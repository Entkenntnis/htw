import Moment from 'moment'
import express, { Request } from 'express'
import { appConfig } from './config.js'
import {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
  Model,
  ModelStatic,
  Sequelize,
} from 'sequelize'
import { i18n } from 'i18next'
import type { Server as HttpServer } from 'node:http'
import type { Server as SocketServer } from 'socket.io'

export interface App {
  config: typeof appConfig
  entry: {
    add(fn: () => void | Promise<void>): void
    start(): Promise<void>
  }
  logger: {
    info(msg: string): void
    warn(msg: string): void
  }
  moment: typeof Moment
  express: ReturnType<typeof express>
  httpServer: HttpServer
  io: SocketServer
  db: Sequelize & {
    models: {
      User: ModelStatic<UserModel>
      Solution: ModelStatic<SolutionModel>
      Session: ModelStatic<SessionModel>
      Room: ModelStatic<RoomModel>
      KVPair: ModelStatic<KVPairModel>
      WormsBotDraft: ModelStatic<WormsBotDraftModel>
      WormsArenaMatch: ModelStatic<WormsArenaMatchModel>
      Event: ModelStatic<EventModel>
    }
  }
  i18n: { get(lng: 'de' | 'en'): i18n }
  csrf: {
    create(req: Request): string
    verify(req: Request, token: string): boolean
  }
  periodic: {
    add(interval: number, fn: () => void): void
  }
  challenges: {
    data: HtwChallenge[]
    dataMap: { [key: number]: HtwChallenge }
    distance: { [key: number]: number }
    getTitle(cid: number, req: Request): string
  }
  storage: {
    setItem(key: string, value: string): Promise<void>
    getItem(key: string): Promise<string | null>
    removeItem(key: string): Promise<void>
  }
  challengeStats: {
    getData(cid: number): Promise<ChallengeStatsData> | ChallengeStatsData
    refreshData(cid: number): Promise<void>
    nuke: () => void
  }
  version: string
  event: {
    create: (key: string, userId: number) => Promise<void>
  }
  chat: {
    complete: (messages: Message[]) => Promise<string>
  }
  experiments: {
    getStatus(
      id: number,
      req: Request
    ): null | { status: 'base' | 'trial'; experimentId: number }
    showTrial(id: number, req: Request): boolean
    withExperiment(id: number): boolean
  }
  metrics: {
    total_requests: number
    bucket_50ms: number
    bucket_100ms: number
    bucket_200ms: number
    bucket_400ms: number
    bucket_800ms: number
    bucket_1600ms: number
    bucket_3500ms: number
    bucket_Inf: number
    pageviews_total: number
  }
  quizData: {
    hasQuizById(quizid: number): boolean
    numberOfQuizzes(): number
    getQuizIds(): number[]
    getQuizTitleById(quizid: number): string
  }
  mapMeta: {
    get(userid: number): Promise<MapMeta>
    markAsCompleted(userid: number, storyid: number): Promise<void>
    onChange(userid: number): Promise<number | null>
    setCommunityFilter(userid: number, state: string): Promise<void>
    setQuizCompleted(userid: number, quizid: number): Promise<void>
    setDifficulty(userid: number, difficulty: 'easy' | 'hard'): Promise<void>
    setPwCheckCompleted(userid: number): Promise<void>
    addJavaquestCompleted(userid: number, id: number): Promise<boolean>
  }
  wormsData: {
    getBot(id: number): Promise<WormsBotMeta | null>
    getBotForUser(id: number, userId: number): Promise<WormsBotMeta | null>
    getBotsForUser(userId: number): Promise<WormsBotMeta[]>
    getBotsByIds(ids: number[]): Promise<WormsBotMeta[]>
    getBotCode(id: number): Promise<string | null>

    getBotElo(botId: number): Promise<number>
    getBotElos(): Promise<Map<number, number>>
    getBotAchievements(): Promise<Set<number>>
    setBotElos(entries: Array<{ botId: number; elo: number }>): Promise<void>

    createBot(input: {
      userId: number
      name: string
      code: string
    }): Promise<WormsBotMutationResult>

    renameBot(input: {
      userId: number
      botId: number
      name: string
    }): Promise<WormsBotMutationResult>

    saveBotCode(input: {
      userId: number
      botId: number
      code: string
    }): Promise<WormsBotMutationResult>

    deleteBot(input: { userId: number; botId: number }): Promise<boolean>
    removeUser(userId: number): Promise<void>

    getMatch(id: number): Promise<WormsMatchMeta | null>
    getMatchForUser(id: number, userId: number): Promise<WormsMatchMeta | null>
    getMatchesForUser(
      userId: number,
      options?: { since?: number }
    ): Promise<WormsMatchMeta[]>
    getOpenMatchForUser(userId: number): Promise<WormsMatchMeta | null>
    getPendingMatches(): Promise<WormsMatchMeta[]>
    getFinishedMatches(): Promise<WormsMatchMeta[]>
    getMatchesForBot(
      botId: number,
      options?: { onlyFinished?: boolean }
    ): Promise<WormsMatchMeta[]>

    getMatchReplay(id: number): Promise<WormsReplay | null>
    getMatchReplays(ids: number[]): Promise<Map<number, WormsReplay>>

    createMatch(input: {
      userId: number
      redBotId: number
      greenBotId: number
    }): Promise<WormsMatchMeta>

    markMatchRunning(id: number): Promise<WormsMatchMeta | null>
    markMatchError(id: number): Promise<WormsMatchMeta | null>
    cancelMatch(id: number): Promise<WormsMatchMeta | null>
    finishMatch(input: {
      id: number
      status: 'red-win' | 'green-win'
      replay: WormsReplay
    }): Promise<WormsMatchMeta | null>

    resetOpenMatches(): Promise<void>
  }
}

export interface MapMeta {
  storiesCompleted: number[]
  storiesAvailable: number[]
  communityFilter: string
  quizzesCompleted: number[]
  difficulty: 'easy' | 'hard'
  pwCheckCompleted: boolean
  javaquestCompleted: number[]
}

export interface Message {
  role: 'user' | 'system' | 'assistant'
  content: string
}

export interface HtwChallenge {
  id: number
  pos: { x: number; y: number }
  title: { de: string; en: string }
  deps: number[]
  date?: string
  noScore?: boolean
  hideLink?: boolean
  renderMapHTML?: (context: {
    App: App
    req: Request
  }) => Promise<string> | string
  author?: string
  showAfterSolve?: boolean
  showAboveScore?: number
  releaseTs?: number
  difficulty?: 'easy' | 'medium' | 'hard'
  html?: { de: string; en: string }
  render?: (context: {
    App: App
    req: Request
    hardMode: boolean
  }) =>
    | Promise<{ de: string; en: string } | string>
    | { de: string; en: string }
    | string
  solution?: string | string[]
  check?: (
    raw: string,
    context: {
      App: App
      req: Request
    }
  ) =>
    | boolean
    | { rawAnswer?: true; answer: string; correct: boolean }
    | Promise<boolean>
    | Promise<{ rawAnswer?: boolean; answer: string; correct: boolean }>
  hidesubmit?: boolean
  renderAfterSolveText?: (context: {
    App: App
    req: Request
  }) =>
    | Promise<{ de: string; en: string } | string>
    | { de: string; en: string }
    | string
  enableFeedback?: boolean
  trialTitle?: string
  color?: string
  hasHardVersion?: boolean
}

export interface ChallengeStatsData {
  solvedBy: number
  solvedByLast4Weeks: number
  lastSolved: string | Date | null
  lastSolvedUserName: string | null
}

// Dates are a bit messy, sometimes, they are strings, sometimes they are dates
// depending on the backend and/or wether the query is raw
// assume it's not parsed

export class UserModel extends Model<
  InferAttributes<UserModel>,
  InferCreationAttributes<UserModel>
> {
  declare id: CreationOptional<number>
  declare name: string
  declare password: string
  declare score: CreationOptional<number>
  declare session_startTime: string | Date | null
  declare session_phase: string | null
  declare session_score: number | null
  declare createdAt: CreationOptional<string | Date>
  declare updatedAt: CreationOptional<string | Date>
  declare RoomId: number | null
  declare last_challenge_solved_ts: string | Date | null
  declare community: CreationOptional<number>
}

export class SolutionModel extends Model<
  InferAttributes<SolutionModel>,
  InferCreationAttributes<SolutionModel>
> {
  declare cid: number
  declare UserId: number
  declare createdAt: CreationOptional<string | Date>
  declare updatedAt: CreationOptional<string | Date>
}

export class SessionModel extends Model<
  InferAttributes<SessionModel>,
  InferCreationAttributes<SessionModel>
> {
  declare sid: string
  declare data: string
  declare expires: string | Date
  declare createdAt: CreationOptional<string | Date>
  declare updatedAt: CreationOptional<string | Date>
}

export class RoomModel extends Model<
  InferAttributes<RoomModel>,
  InferCreationAttributes<RoomModel>
> {
  declare id: CreationOptional<number>
  declare name: string
  declare createdAt: CreationOptional<string | Date>
  declare updatedAt: CreationOptional<string | Date>
}

export class KVPairModel extends Model<
  InferAttributes<KVPairModel>,
  InferCreationAttributes<KVPairModel>
> {
  declare key: string
  declare value: string
  declare createdAt: CreationOptional<string | Date>
  declare updatedAt: CreationOptional<string | Date>
}

export class WormsBotDraftModel extends Model<
  InferAttributes<WormsBotDraftModel>,
  InferCreationAttributes<WormsBotDraftModel>
> {
  declare id: CreationOptional<number>
  declare name: string
  declare code: string
  declare UserId: number
  declare createdAt: CreationOptional<string | Date>
  declare updatedAt: CreationOptional<string | Date>
}

export class WormsArenaMatchModel extends Model<
  InferAttributes<WormsArenaMatchModel>,
  InferCreationAttributes<WormsArenaMatchModel>
> {
  declare id: CreationOptional<number>
  declare status: WormsMatchStatus
  declare redBotId: number | null
  declare greenBotId: number | null
  declare UserId: number
  declare replay: string
  declare createdAt: CreationOptional<string | Date>
  declare updatedAt: CreationOptional<string | Date>
}

export class EventModel extends Model<
  InferAttributes<EventModel>,
  InferCreationAttributes<EventModel>
> {
  declare id: CreationOptional<number>
  declare key: string
  declare userId: number | null
  declare createdAt: CreationOptional<string | Date>
  declare updatedAt: CreationOptional<string | Date>
}

declare global {
  namespace Express {
    interface Request {
      user?: UserModel
      lng: 'de' | 'en'
      session: SessionData
      sessionManager: {
        save: () => Promise<void>
      }
      measure(): void
      flash(): { [key: string]: string[] }
      flash(message: string): string[]
      flash(type: string, message: string[] | string): number
      flash(type: string, format: string, ...args: any[]): number
    }
    interface Application {
      // This is mostly happening with AI generated code (weird)
      // and the types are just somehow not matched for reasons that really I can't find out
      // so use this (it's the same as get, only explicitly typed)
      get_async_fix: (
        route: string,
        handler:
          | ((req: express.Request, res: express.Response) => Promise<void>)
          | {} // <-- sometimes the editor gives a longer async function the wrong type {}, catch it here
      ) => void
    }
  }
}

interface SessionData {
  userId?: number
  csrfSecret?: string
  joinRoom?: string
  registerValues?: object
  joinValues?: object
  roomValues?: object
  rooms?: string[]
  loginFail?: boolean
  rates?: { [key: string]: { count: number; lockedUntil: number } }
  answers?: { [key: number]: { answers: string[] } }
  chal117?: DungeonData
  chal303_ts?: number
  chal303_result?: string
  chal338_ts?: number
  chal338_result?: string
  maze?: { x: number; y: number }
  lastTestRun?: [number | 'me', number | 'me']
  lastWormsTab?:
    | 'two-player'
    | 'single-player'
    | 'arena'
    | 'your-bots'
    | 'guide'
  lastWormsBotId?: number
  mortalCoilLastLevel?: number
  ssoVerifier?: string
  ssoIss?: string
  sso_sid?: string
  sso_sub?: string
  sso_linkExisting?: boolean
  continuationUrl?: string
  goHereOnMap?: number
  lastMainColor?: string
  returnToLogbook?: boolean
  experimentOptOut?: boolean
  __hackyExperimentOptOutBecauseHardMode?: boolean
  __loggedInWithSSO?: boolean
  __hasSentPromoEvent?: boolean
}

export interface DungeonData {
  health: number
  state:
    | null
    | 'choice'
    | 'safe'
    | 'chamber'
    | 'done'
    | 'combat'
    | 'dices'
    | 'death'
    | 'instadeath'
  hall: number
  isReturn: boolean
  choices: string[]
  values: number[]
}

export type RenderPageOptions =
  | string
  | {
      page: string
      user?: UserModel
      backHref?: string
      backMode?: 'fixed' | 'history'
      props?: object
      heading?: string
      title?: string
      content?: string
      backButton?: boolean
      outsideOfContainer?: boolean
      bodyClass?: string
    }

export interface WormsReplay {
  xRed: number
  yRed: number
  dirRed: number

  xGreen: number
  yGreen: number
  dirGreen: number

  redElo: number
  greenElo: number

  dirs: number[]

  winner: 'red' | 'green' | ''
  withCrash?: boolean
  aborted?: boolean
}

export type WormsStart = Pick<
  WormsReplay,
  'xRed' | 'yRed' | 'dirRed' | 'xGreen' | 'yGreen' | 'dirGreen'
>

export type HintsData = {
  [key: number]: { entries: { question: string; answer: string }[] }
}

export interface ExperimentDefinition {
  id: number
  challenge: number
  description: string
  startTs: number
  endTs: number
  beginnersOnly?: boolean
  betterComlink?: boolean
  baseImg?: string
  trialImg?: string
  results?: ExperimentResult
  learning?: string
}

export interface ExperimentResult {
  numEvents: number
  nShowBase: number
  nShowTrial: number
  nVisitorsBase: number
  nVisitorsTrial: number
  nSolversBase: number
  nSolversTrial: number
}

export interface MortalCoilLevelMeta {
  width: number
  height: number
  offset: number
  length: number
}

export interface MortalCoilLevelData {
  width: number
  height: number
  packed: Buffer
}

export interface WormsBotMeta {
  readonly id: number
  readonly name: string
  readonly userId: number
  readonly createdAt: number
  readonly updatedAt: number
}

export type WormsBotMutationResult =
  | { ok: true; bot: WormsBotMeta }
  | {
      ok: false
      reason:
        | 'invalid-name'
        | 'name-exists'
        | 'limit-reached'
        | 'not-found'
        | 'code-too-long'
    }

export type WormsMatchStatus =
  | 'pending'
  | 'running'
  | 'red-win'
  | 'green-win'
  | 'error'
  | 'cancelled'

export interface WormsMatchMeta {
  readonly id: number
  readonly status: WormsMatchStatus
  readonly redBotId: number | null
  readonly greenBotId: number | null
  readonly userId: number
  readonly createdAt: number
  readonly updatedAt: number
}
