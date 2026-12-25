/**
 *
 * @param {{App: import("./types.js").App, req: import("express").Request, solved: number[]}} param0
 * @returns {Promise<string>}
 */
export async function customMapHtmlCreator({ App, req, solved }) {
  if (!req.user) return ''

  const showAll =
    App.config.editors.includes(req.user.name) ||
    App.config.demos.includes(req.user.name)

  const mapMeta = await App.mapMeta.get(req.user.id)

  const logbookVisible = showAll || mapMeta.storiesAvailable.length > 0 // any story available
  const enoughVisible = showAll || mapMeta.storiesAvailable.includes(4) // story 4 available
  const musicVisible = showAll || mapMeta.storiesAvailable.includes(5) // story 5 available

  const hackerQuizVisible =
    showAll || req.user.score >= 100 || mapMeta.storiesAvailable.includes(3)
  const wwwmVisible = req.user.score >= 150 || showAll
  const mortalCoilVisible = req.user.score >= 200 || showAll
  const wormsVisible = req.user.score >= 250 || showAll
  const pleaseFixMeVisible = req.user.score >= 300 || showAll

  const showWwwmLocked = !wwwmVisible && hackerQuizVisible
  const showMortalcoilLocked = wwwmVisible && !mortalCoilVisible
  const showWormsLocked = mortalCoilVisible && !wormsVisible
  const showPleaseFixMeLocked = wormsVisible && !pleaseFixMeVisible

  let numberOfQuizzes = App.quizData.numberOfQuizzes()
  let quizzesCompleted = 0
  for (const id of mapMeta.quizzesCompleted) {
    if (App.quizData.hasQuizById(id)) {
      quizzesCompleted++
    }
  }

  const percentQuizzesCompleted =
    numberOfQuizzes > 0
      ? Math.round((quizzesCompleted / numberOfQuizzes) * 100)
      : 0

  const JAVAQUEST_TASK_COUNT = 66
  const javaquestCompleted = new Set(mapMeta.javaquestCompleted).size
  const percentJavaquestCompleted = Math.round(
    (Math.min(javaquestCompleted, JAVAQUEST_TASK_COUNT) /
      JAVAQUEST_TASK_COUNT) *
      100
  )

  let mortalcoillevel = 0

  if (mortalCoilVisible) {
    const raw = parseInt(
      (await App.storage.getItem(`mortalcoil_${req.user.id}`)) ?? 'NaN'
    )
    if (!isNaN(raw)) {
      mortalcoillevel = raw
    }
  }

  let wwwm_win = false
  if (wwwmVisible) {
    if (await App.storage.getItem(`wwwm-win-${req.user.id}`)) {
      wwwm_win = true
    }
  }

  let output = ''

  if (hackerQuizVisible) {
    if (req.lng == 'en') {
      output += `<a draggable="false" href="/quiz" style="position:absolute;left:1350px;top:120px;" class="text-reset text-decoration-none fade-in">
            <div>Hacker Quiz</div>
            <img draggable="false" src="/quiz/logo.png" style="width:52px;margin-left:12px">
            ${
              percentQuizzesCompleted > 0
                ? `<div style="position: absolute; right: 6px; bottom: -9px; background: rgba(60,60,60,0.95); color: #fff; font-size:12px; padding:4px 7px; border-radius:12px; min-width:24px; text-align:center; box-shadow: 0 1px 0 rgba(0,0,0,0.3);">${percentQuizzesCompleted}%</div>`
                : ''
            }
          </a>`
    } else {
      // JavaQuest for German
      const icon = `<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 384 512" aria-hidden="true" focusable="false" style="width: 35px; color: #be185d; margin-left: 28px; margin-top: 2px;"><path fill="currentColor" d="M277.8 312.9c9.8-6.7 23.4-12.5 23.4-12.5s-38.7 7-77.2 10.2c-47.1 3.9-97.7 4.7-123.1 1.3-60.1-8 33-30.1 33-30.1s-36.1-2.4-80.6 19c-52.5 25.4 130 37 224.5 12.1zm-85.4-32.1c-19-42.7-83.1-80.2 0-145.8 103.7-81.8 50.5-135 50.5-135 21.5 84.5-75.6 110.1-110.7 162.6-23.9 35.9 11.7 74.4 60.2 118.2zM307 104.6c.1 0-175.2 43.8-91.5 140.2 24.7 28.4-6.5 54-6.5 54s62.7-32.4 33.9-72.9C216 188.1 195.4 169.3 307 104.6zm-6.1 270.5c-.5 1-1.2 1.8-2 2.6 128.3-33.7 81.1-118.9 19.8-97.3-3.3 1.2-6.2 3.4-8.2 6.3 3.6-1.3 7.3-2.3 11-3 31-6.5 75.5 41.5-20.6 91.4zM348 437.4s14.5 11.9-15.9 21.2c-57.9 17.5-240.8 22.8-291.6 .7-18.3-7.9 16-19 26.8-21.3 11.2-2.4 17.7-2 17.7-2-20.3-14.3-131.3 28.1-56.4 40.2 204.2 33.2 372.4-14.9 319.4-38.8zM124.5 396c-78.7 22 47.9 67.4 148.1 24.5-9.8-3.8-19.2-8.4-28.2-13.8-44.7 8.5-65.4 9.1-106 4.5-33.5-3.8-13.9-15.2-13.9-15.2zm179.8 97.2c-78.7 14.8-175.8 13.1-233.3 3.6 0-.1 11.8 9.7 72.4 13.6 92.2 5.9 233.8-3.3 237.1-46.9 0 0-6.4 16.5-76.2 29.7zM260.7 353c-59.2 11.4-93.5 11.1-136.8 6.6-33.5-3.5-11.6-19.7-11.6-19.7-86.8 28.8 48.2 61.4 169.5 25.9-7.8-2.8-15-7.1-21.1-12.8z"></path></svg>`
      output += `<a draggable="false" href="/javaquest" style="position:absolute;left:1335px;top:105px;" class="text-reset text-decoration-none fade-in">
            <div style="text-align: center;">JavaQuest<br>"Alles Logisch"</div>
            ${icon}
            ${
              percentJavaquestCompleted > 0
                ? `<div style="position: absolute; right: 6px; bottom: -9px; background: rgba(60,60,60,0.95); color: #fff; font-size:12px; padding:4px 7px; border-radius:12px; min-width:24px; text-align:center; box-shadow: 0 1px 0 rgba(0,0,0,0.3);">${percentJavaquestCompleted}%</div>`
                : ''
            }
          </a>`
    }
  }

  if (wwwmVisible) {
    output += `<a draggable="false" href="/wer-wird-wort-millionaer" style="position:absolute;left:1530px;top:122px;" class="text-reset text-decoration-none fade-in">
            <img draggable="false" src="/wwwm.png" style="width:78px;">
            ${wwwm_win ? `<div style="position: absolute; right: 0px; bottom: -9px; color: #fff; font-size:24px; padding:4px 7px; border-radius:12px; min-width:24px; text-align:center; box-shadow: 0 1px 0 rgba(0,0,0,0.3);">🏆</div>` : ''}
          </a>`
  }

  if (mortalCoilVisible) {
    output += `<a draggable="false" href="/mortal-coil" style="position:absolute;left:1670px;top:116px;" class="text-reset text-decoration-none fade-in">
            <div>Mortal Coil</div>
            <img draggable="false" src="/mortal_coil.png" style="width:42px;margin-top:6px;margin-left:14px;">
            ${
              mortalcoillevel
                ? `
                    <div style="position: absolute; right: 6px; bottom: -9px; background: rgba(60,60,60,0.95); color: #fff; font-size:12px; padding:4px 7px; border-radius:12px; min-width:24px; text-align:center; box-shadow: 0 1px 0 rgba(0,0,0,0.3);">${mortalcoillevel}</div>
                  `
                : ''
            }
          </a>`
  }

  if (showWwwmLocked) {
    output += `<div class="lang-picker fade-in text-reset text-decoration-none" style="position:absolute;left:1470px;top:126px;gap:8px;padding:3px 6px;z-index:1;">
        <span style="font-weight:600;color:#ddd;">${req.lng == 'de' ? '🔒 ab 150 Punkten' : '🔒 from 150 points'}</span>
      </div>`
  }

  if (showMortalcoilLocked) {
    output += `<div class="lang-picker fade-in text-reset text-decoration-none" style="position:absolute;left:1670px;top:126px;gap:8px;padding:3px 6px;z-index:1;">
        <span style="font-weight:600;color:#ddd;">${req.lng == 'de' ? '🔒 ab 200 Punkten' : '🔒 from 200 points'}</span>
      </div>`
  }

  if (showWormsLocked) {
    output += `<div class="lang-picker fade-in text-reset text-decoration-none" style="position:absolute;left:1823px;top:126px;gap:8px;padding:3px 6px;z-index:1;">
        <span style="font-weight:600;color:#ddd;">${req.lng == 'de' ? '🔒 ab 250 Punkten' : '🔒 from 250 points'}</span>
      </div>`
  }

  if (showPleaseFixMeLocked) {
    output += `<div class="lang-picker fade-in text-reset text-decoration-none" style="position:absolute;left:1930px;top:126px;gap:8px;padding:3px 6px;z-index:1;">
        <span style="font-weight:600;color:#ddd;">${req.lng == 'de' ? '🔒 ab 300 Punkten' : '🔒 from 300 points'}</span>
      </div>`
  }

  if (wormsVisible) {
    output += `<a draggable="false" href="/worms" style="position:absolute;left:1823px;top:118px;" class="text-reset text-decoration-none fade-in">
            <div>Worms</div>
            <img draggable="false" src="/worms.png" style="width:46px">
          </a>`
  }

  if (pleaseFixMeVisible) {
    output += `<a draggable="false" href="/please-fix-me" style="position:absolute;left:1930px;top:120px;" class="text-reset text-decoration-none fade-in">
            <div>Please Fix Me!</div>
            <img draggable="false" src="/pfm.png" style="width:65px;margin-left:16px; margin-top: 2px; border-radius: 4px; border: 1px solid #2c2c2cff;">
          </a>`
  }

  // if (
  //   req.user.score >= 128 &&
  //   !req.session.__loggedInWithSSO &&
  //   !mapMeta.pwCheckCompleted
  // ) {
  //   output += `
  //     <a draggable="false" href="/pw-check" style="position:absolute;left:1180px;top:8px;" class="text-reset text-decoration-none fade-in">
  //       <div>Passwort-Check</div>
  //       <img draggable="false" src="/password_check.png" style="width:46px; margin-left: 30px; margin-top: 2px;">
  //     </a>`
  // }

  if (App.config.editors.includes(req.user.name)) {
    output += `<div style="position: absolute; left: 1000px; top: -25px;">
    <a draggable="false" href="/survey" style="margin-left: 24px;">Survey</a>
            <a draggable="false" href="/events" style="margin-left: 24px;">Events</a>
            <a href="/experiments" draggable="false" style="margin-left: 24px;">Experiments</a>
            <a draggable="false" href="/feedback" style="margin-left: 24px;">Feedback</a>
            <a draggable="false" href="/kpi" style="margin-left: 24px;">MAU</a>
            <a href="/mapflow" draggable="false" style="margin-left: 24px;">MapFlow</a>
            <a href="${prometheusUrl}" target="_blank" draggable="false" style="margin-left: 24px;">Perf-Monitor</a>
            <a draggable="false" href="/quiz-stats" style="margin-left: 24px;">(Quiz-Stats)</a>
            <a draggable="false" href="/questions" style="margin-left: 24px;">(Questions)</a>
          </div>`

    // dev, wip
    // output += `
    //   <a draggable="false" href="/cooles-game" style="position:absolute;left:1383px;top:312px;" class="text-reset text-decoration-none fade-in">
    //     <div>Cooles Game</div>
    //     <img draggable="false" src="/spaceship.png" style="width:46px; margin-left: 30px; margin-top: 2px;">
    //   </a>
    // `
  }

  const newStoriesCount = !showAll
    ? mapMeta.storiesAvailable.filter(
        (storyid) => !mapMeta.storiesCompleted.includes(storyid)
      ).length
    : 0

  if (logbookVisible) {
    output += `<a draggable="false" href="/logbook" style="position:absolute;left:1194px;top:120px;" class="text-reset text-decoration-none fade-in">
            <div>${req.lng == 'de' ? 'Reisebericht' : 'Travel Log'}</div>
            <img draggable="false" src="/story/book.png" style="width:40px;margin-left:21px; margin-top: 3px; border-radius: 6px;">
            ${
              newStoriesCount > 0
                ? `
                  <span
                    title="${
                      req.lng == 'de'
                        ? newStoriesCount == 1
                          ? '1 neuer Eintrag'
                          : `${newStoriesCount} neue Einträge`
                        : newStoriesCount == 1
                          ? '1 new entry'
                          : `${newStoriesCount} new entries`
                    }"
                    style="
                      position: absolute;
                      bottom: -2px;
                      right: 0px;
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      min-width: 21px;
                      height: 21px;
                      padding: 0 6px;
                      border-radius: 999px;
                      background: #f59e0b;
                      color: #111;
                      font-size: 12px;
                      font-weight: 700;
                      line-height: 1;
                      box-shadow: 0 0 0 2px #1f1f1f;
                    "
                  >+${newStoriesCount}</span>
                `
                : ''
            }
          </a>`
  }

  if (enoughVisible) {
    output += `<a draggable="false" href="/enough" style="position:absolute;left:140px;top:955px;" class="text-reset text-decoration-none fade-in">
            <div>&nbsp;&nbsp;&nbsp;Enough</div>
            <img draggable="false" src="/enough.png" style="width:65px;margin-top:6px;">
          </a>`
  }

  if (musicVisible) {
    output += `<a draggable="false" href="/music" target="_blank" style="position:absolute;left:158px;top:1160px;" class="text-reset text-decoration-none fade-in">
            <div>Musik</div>
            <img draggable="false" src="/musical-note.png" style="width:36px; margin-top: 4px;">
          </a>`
  }

  if (solved.includes(300)) {
    output += `
      <div class="lang-picker fade-in difficulty-picker map-glassy-backdrop" style="position: absolute; left: 1790px; top: 210px; display: flex; flex-direction: column; align-items: flex-start; gap: 0; padding-bottom: 6px; padding-top: 6px;">
        <div style="opacity:0.8;">${req.lng == 'de' ? 'Filter' : 'Filter'}</div>
        <label style="display:flex; align-items:center; gap:6px; cursor:pointer;">
          <input style="cursor: pointer;" type="checkbox" id="show-easy" ${mapMeta.communityFilter.includes('E') ? 'checked' : ''}/>
          <span>${req.lng == 'de' ? 'Einfach' : 'Easy'}</span>
        </label>
        <label style="display:flex; align-items:center; gap:6px; cursor:pointer;">
          <input style="cursor: pointer;" type="checkbox" id="show-medium" ${mapMeta.communityFilter.includes('M') ? 'checked' : ''}/>
          <span>${req.lng == 'de' ? 'Mittel' : 'Medium'}</span>
        </label>
        <label style="display:flex; align-items:center; gap:6px; cursor:pointer; margin-bottom: 0;">
          <input style="cursor: pointer;" type="checkbox" id="show-hard" ${mapMeta.communityFilter.includes('H') ? 'checked' : ''}/>
          <span>${req.lng == 'de' ? 'Schwer' : 'Hard'}</span>
        </label>
      </div>

      <style>
        body.hide-easy .map-difficulty-easy { display: none; }
        body.hide-medium .map-difficulty-medium { display: none; }
        body.hide-hard .map-difficulty-hard { display: none; }
        .difficulty-picker input {
          accent-color: var(--main-color);
        }
      </style>
      <script>
        (function() {
          function applyVisibility() {
            var easy = document.getElementById('show-easy');
            var medium = document.getElementById('show-medium');
            var hard = document.getElementById('show-hard');

            if (!easy || !medium || !hard) return;

            document.body.classList.toggle('hide-easy', !easy.checked);
            document.body.classList.toggle('hide-medium', !medium.checked);
            document.body.classList.toggle('hide-hard', !hard.checked);

            // Persist selection to server as a compact filter string like "E", "EM", "EMH"
            try {
              var filter = (easy.checked ? 'E' : '') + (medium.checked ? 'M' : '') + (hard.checked ? 'H' : '');
              fetch('/community-filter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ filter: filter })
              });
            } catch (e) {
              // Ignore network errors silently
            }
          }

          var easyCb = document.getElementById('show-easy');
          var mediumCb = document.getElementById('show-medium');
          var hardCb = document.getElementById('show-hard');

          if (easyCb) easyCb.addEventListener('change', applyVisibility);
          if (mediumCb) mediumCb.addEventListener('change', applyVisibility);
          if (hardCb) hardCb.addEventListener('change', applyVisibility);

          // Initialize based on current checkbox states
          applyVisibility();
        })();
      </script>
    `
  }

  return `
    <img style="position:absolute;left:110px;top:100px;z-index:-1;" src="/start_galaxy.png">
    <img style="position:absolute;left:1298px;top:903px;z-index:-1;" src="/passage_galaxy.png">
    <img style="position:absolute;left:650px;top:1640px;z-index:-1;" src="/passage_2_galaxy.png">
    <span style="position:absolute; left:680px; top:1680px;z-index:-2; font-size:8px;">&#87;&#65;&#76;&#68;&#79;</span>
    ${output}
  `
}

const prometheusUrl =
  'https://prometheus.arrrg.de/query?g0.expr=label_replace%28rate%28http_request_duration_seconds_bucket%7Ble%3D%220.05%22%7D%5B5m%5D%29%2C+%22bucket%22%2C+%220-0.05%22%2C+%22%22%2C+%22%22%29+or+label_replace%28%28rate%28http_request_duration_seconds_bucket%7Ble%3D%220.1%22%7D%5B5m%5D%29+-+ignoring%28le%29+rate%28http_request_duration_seconds_bucket%7Ble%3D%220.05%22%7D%5B5m%5D%29%29%2C+%22bucket%22%2C+%220.05-0.1%22%2C+%22%22%2C+%22%22%29+or+label_replace%28%28rate%28http_request_duration_seconds_bucket%7Ble%3D%220.2%22%7D%5B5m%5D%29+-+ignoring%28le%29+rate%28http_request_duration_seconds_bucket%7Ble%3D%220.1%22%7D%5B5m%5D%29%29%2C+%22bucket%22%2C+%220.1-0.2%22%2C+%22%22%2C+%22%22%29+or+label_replace%28%28rate%28http_request_duration_seconds_bucket%7Ble%3D%220.4%22%7D%5B5m%5D%29+-+ignoring%28le%29+rate%28http_request_duration_seconds_bucket%7Ble%3D%220.2%22%7D%5B5m%5D%29%29%2C+%22bucket%22%2C+%220.2-0.4%22%2C+%22%22%2C+%22%22%29+or+label_replace%28%28rate%28http_request_duration_seconds_bucket%7Ble%3D%220.8%22%7D%5B5m%5D%29+-+ignoring%28le%29+rate%28http_request_duration_seconds_bucket%7Ble%3D%220.4%22%7D%5B5m%5D%29%29%2C+%22bucket%22%2C+%220.4-0.8%22%2C+%22%22%2C+%22%22%29+or+label_replace%28%28rate%28http_request_duration_seconds_bucket%7Ble%3D%221.6%22%7D%5B5m%5D%29+-+ignoring%28le%29+rate%28http_request_duration_seconds_bucket%7Ble%3D%220.8%22%7D%5B5m%5D%29%29%2C+%22bucket%22%2C+%220.8-1.6%22%2C+%22%22%2C+%22%22%29+or+label_replace%28%28rate%28http_request_duration_seconds_bucket%7Ble%3D%223.5%22%7D%5B5m%5D%29+-+ignoring%28le%29+rate%28http_request_duration_seconds_bucket%7Ble%3D%221.6%22%7D%5B5m%5D%29%29%2C+%22bucket%22%2C+%221.6-3.5%22%2C+%22%22%2C+%22%22%29+or+label_replace%28%28rate%28http_request_duration_seconds_bucket%7Ble%3D%22%2BInf%22%7D%5B5m%5D%29+-+ignoring%28le%29+rate%28http_request_duration_seconds_bucket%7Ble%3D%223.5%22%7D%5B5m%5D%29%29%2C+%22bucket%22%2C+%223.5-Inf%22%2C+%22%22%2C+%22%22%29&g0.show_tree=0&g0.tab=graph&g0.range_input=6h&g0.res_type=auto&g0.res_density=medium&g0.display_mode=stacked&g0.show_exemplars=0'
