import type { ToolArticle } from '../tools'
import { coreArticles1 } from './core-1'
import { coreArticles2 } from './core-2'
import { coreArticles3 } from './core-3'
import { coreArticles4 } from './core-4'
import { coreArticles5 } from './core-5'
import { coreArticles6 } from './core-6'

/** Hand-written articles for the tools defined directly in tools.ts, keyed by tool id. */
export const coreArticles: Record<string, ToolArticle> = {
  ...coreArticles1,
  ...coreArticles2,
  ...coreArticles3,
  ...coreArticles4,
  ...coreArticles5,
  ...coreArticles6,
}
