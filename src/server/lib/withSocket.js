import { Server } from 'socket.io'
import cookieParser from 'cookie-parser'
import { readSession, session_cookie_key } from './expressSession.js'

/** open connections per identity, beyond that the oldest one is closed */
const maxSocketsPerIdentity = 5

/**
 * socket.io on the same server and origin as the website. A signed session
 * cookie is required; logged in users additionally have socket.data.userId set.
 *
 * @param {import("../../data/types.js").App} App
 */
export function withSocket(App) {
  App.io = new Server(App.httpServer, {
    // clients only send small requests, nothing big
    maxHttpBufferSize: 10_000,
  })

  /**
   * connected sockets per identity, oldest first
   * @type {Map<string, Set<import('socket.io').Socket>>}
   */
  const socketsByIdentity = new Map()
  const parseCookies = cookieParser(App.config.sessionSecret)

  App.io.use(async (socket, next) => {
    try {
      /** @type {any} */
      const req = socket.request
      // same signed session cookie as for normal page requests
      parseCookies(req, /** @type {any} */ ({}), () => {})
      const sid = req.signedCookies?.[session_cookie_key]
      if (typeof sid != 'string' || sid.length > 32) {
        next(new Error('missing session'))
        return
      }
      const session = await readSession(App, sid)
      const userId = session?.userId

      if (typeof userId == 'number') {
        socket.data.userId = userId
        socket.data.identity = 'u:' + userId
      } else {
        // guests are counted per browser session
        socket.data.identity = 's:' + sid
      }

      next()
    } catch (e) {
      next(new Error('session lookup failed'))
    }
  })

  // counted only once the connection is really there: socket.io drops a
  // connection that closes during the middleware without a disconnect event
  App.io.on('connection', (socket) => {
    /** @type {string | undefined} */
    const identity = socket.data.identity
    if (!identity) return

    let own = socketsByIdentity.get(identity)
    if (!own) {
      own = new Set()
      socketsByIdentity.set(identity, own)
    }
    const sockets = own
    sockets.add(socket)
    socket.once('disconnect', () => {
      sockets.delete(socket)
      if (sockets.size == 0 && socketsByIdentity.get(identity) === sockets) {
        socketsByIdentity.delete(identity)
      }
    })

    // too many: the oldest ones give way, the page that was just opened
    // always works
    const excess = Math.max(0, sockets.size - maxSocketsPerIdentity)
    const oldest = [...sockets].slice(0, excess)
    for (const old of oldest) old.disconnect(true)
  })
}
