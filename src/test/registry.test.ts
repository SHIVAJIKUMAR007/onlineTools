import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { categories, categoryById } from '@/data/categories'
import { popularOrder, popularTools, relatedTools, toolById, toolBySlug, toolPath, tools, toolsInCategory } from '@/data/tools'
import { docPages } from '@/data/pages'
import { BLOG_AUTHOR, blogPosts, blogPostWordCount } from '@/data/blog'
import { implementedToolIds, toolComponent } from '@/tools/registry'
import { searchTools } from '@/lib/search'
import { allPublicPaths, lastModifiedFor, seoForPath } from '@/lib/seo'

describe('tool registry', () => {
  it('has at least 30 tools', () => {
    expect(tools.length).toBeGreaterThanOrEqual(30)
  })
  it('has unique ids and slugs, and routes that match the slug', () => {
    expect(new Set(tools.map((t) => t.id)).size).toBe(tools.length)
    expect(new Set(tools.map((t) => t.slug)).size).toBe(tools.length)
    for (const t of tools) expect(toolPath(t)).toBe(`/${t.slug}`)
  })
  it('does not collide with static routes', () => {
    const reserved = new Set(['tools', 'blog', 'about', 'privacy', 'terms', 'disclaimer', 'contact', ...categories.map((c) => c.slug)])
    for (const t of tools) expect(reserved.has(t.slug)).toBe(false)
  })
  it('implements a component for every tool and nothing extra', () => {
    expect(implementedToolIds.sort()).toEqual(tools.map((t) => t.id).sort())
    for (const t of tools) expect(toolComponent(t.id)).not.toBeNull()
  })
  it('has complete content for every tool', () => {
    for (const t of tools) {
      expect(t.name.length, t.id).toBeGreaterThan(2)
      expect(t.description.length, t.id).toBeGreaterThan(20)
      expect(t.intro.length, t.id).toBeGreaterThan(60)
      expect(t.steps.length, t.id).toBeGreaterThanOrEqual(3)
      expect(t.features.length, t.id).toBeGreaterThanOrEqual(3)
      expect(t.faqs.length, t.id).toBeGreaterThanOrEqual(2)
      expect(t.keywords.length, t.id).toBeGreaterThan(1)
      expect(t.article.title.length, t.id).toBeGreaterThan(10)
      const articleWords = t.article.paragraphs.join(' ').trim().split(/\s+/).filter(Boolean)
      expect(articleWords.length, `${t.id} article word count`).toBeGreaterThanOrEqual(200)
      expect(categoryById(t.category), t.id).toBeDefined()
      if (t.kind === 'file') expect(t.accept!.length, t.id).toBeGreaterThan(0)
    }
  })
  it('gives every tool an article whose title and paragraphs appear on no other tool', () => {
    const titles = new Map<string, string>()
    const paragraphs = new Map<string, string>()
    for (const t of tools) {
      const title = t.article.title.trim().toLowerCase()
      expect(titles.get(title), `${t.id} article title duplicates ${titles.get(title)}`).toBeUndefined()
      titles.set(title, t.id)
      for (const p of t.article.paragraphs) {
        const key = p.trim().toLowerCase()
        expect(paragraphs.get(key), `${t.id} paragraph duplicates ${paragraphs.get(key)}`).toBeUndefined()
        paragraphs.set(key, t.id)
      }
    }
  })
  it('keeps articles free of the old generated-template phrasing and dashes', () => {
    for (const t of tools) {
      const text = [t.article.title, ...t.article.paragraphs].join(' ')
      expect(text, t.id).not.toMatch(/A practical guide to|is designed for .* tasks that need/)
      expect(text, `${t.id} uses an em or en dash`).not.toMatch(/[–—]/)
    }
  })
  it('only references related tools that exist, never itself', () => {
    for (const t of tools) {
      expect(t.related.length, t.id).toBeGreaterThanOrEqual(3)
      for (const r of t.related) {
        expect(toolById(r), `${t.id} -> ${r}`).toBeDefined()
        expect(r).not.toBe(t.id)
      }
      expect(relatedTools(t)).toHaveLength(t.related.length)
    }
  })
  it('lists every category with tools and covers each tool in some category', () => {
    for (const c of categories) expect(toolsInCategory(c.id).length, c.id).toBeGreaterThan(0)
    for (const t of tools) expect(categories.some((c) => toolsInCategory(c.id).includes(t)), t.id).toBe(true)
  })
  it('shows the requested popular tools on the homepage, in order', () => {
    expect(popularTools().map((t) => t.id)).toEqual(popularOrder)
    expect(popularOrder).toHaveLength(8)
  })
  it('requires the tools named in the brief', () => {
    for (const slug of ['image-compressor', 'image-resizer', 'png-to-jpg', 'png-to-webp', 'background-remover', 'pdf-merger', 'json-formatter', 'pdf-compressor', 'jwt-decoder', 'hash-generator']) {
      expect(toolBySlug(slug), slug).toBeDefined()
    }
  })
})

describe('search', () => {
  const top = (q: string) => searchTools(q).map((h) => h.tool.id)
  it('finds by name, keyword, description and category', () => {
    expect(top('compress')[0]).toBe('image-compressor')
    expect(top('merge pdf')[0]).toBe('pdf-merger')
    expect(top('exif')).toContain('image-metadata-viewer')
    expect(top('iphone')).toContain('heic-to-jpg')
    expect(top('developer').length).toBeGreaterThan(5)
  })
  it('requires every word to match', () => {
    expect(top('pdf zebra')).toEqual([])
  })
  it('returns nothing for empty queries and ignores case and accents', () => {
    expect(searchTools('')).toEqual([])
    expect(top('JSON')[0]).toBe('json-formatter')
    expect(top('cömpress')).toContain('image-compressor')
  })
  it('tolerates a missing letter', () => {
    expect(top('pdf mrger')).toContain('pdf-merger')
  })
})

describe('SEO', () => {
  const site = 'https://example.test'
  it('covers every public route and none is null', () => {
    const paths = allPublicPaths()
    expect(paths).toHaveLength(3 + categories.length + tools.length + docPages.length + blogPosts.length)
    for (const p of paths) expect(seoForPath(p, site), p).not.toBeNull()
    expect(seoForPath('/does-not-exist', site)).toBeNull()
  })
  it('has unique titles and descriptions of sensible length', () => {
    const titles = new Set<string>()
    const descriptions = new Set<string>()
    for (const p of allPublicPaths()) {
      const s = seoForPath(p, site)!
      expect(s.title.length, p).toBeGreaterThan(15)
      expect(s.title.length, `${p} title length`).toBeLessThanOrEqual(75)
      expect(s.description.length, p).toBeGreaterThan(50)
      expect(s.description.length, `${p} description`).toBeLessThanOrEqual(200)
      expect(titles.has(s.title), `duplicate title: ${s.title}`).toBe(false)
      expect(descriptions.has(s.description), `duplicate description at ${p}`).toBe(false)
      titles.add(s.title)
      descriptions.add(s.description)
    }
  })
  it('uses absolute canonical URLs without trailing slashes', () => {
    expect(seoForPath('/pdf-merger', site)!.canonical).toBe('https://example.test/pdf-merger')
    expect(seoForPath('/pdf-merger/', site)!.canonical).toBe('https://example.test/pdf-merger')
    expect(seoForPath('/', site)!.canonical).toBe('https://example.test/')
  })
  it('emits breadcrumbs, software and FAQ schema for tools', () => {
    const types = seoForPath('/image-resizer', site)!.jsonLd.map((j) => j['@type'])
    expect(types).toEqual(['BreadcrumbList', 'SoftwareApplication', 'FAQPage'])
  })
  it('emits WebSite schema with a search action on the home page', () => {
    const ld = seoForPath('/', site)!.jsonLd
    expect(ld[0]).toMatchObject({ '@type': 'WebSite' })
    expect(JSON.stringify(ld[0])).toContain('/tools?q={search_term_string}')
  })
  it('only marks up FAQ content that is visible in the page body', () => {
    for (const t of tools) {
      const s = seoForPath(`/${t.slug}`, site)!
      const faq = s.jsonLd.find((j) => j['@type'] === 'FAQPage') as { mainEntity: { name: string }[] }
      for (const q of faq.mainEntity) expect(s.bodyHtml, t.id).toContain(q.name.replace(/&/g, '&amp;'))
    }
  })
  it('escapes HTML in static content and has a single h1', () => {
    for (const p of allPublicPaths()) {
      const body = seoForPath(p, site)!.bodyHtml
      expect(body.match(/<h1[ >]/g), p).toHaveLength(1)
      expect(body).not.toMatch(/<script/i)
    }
  })
  it('links to related tools that exist', () => {
    const body = seoForPath('/pdf-merger', site)!.bodyHtml
    for (const m of body.matchAll(/href="(\/[a-z0-9-]+)"/g)) expect(allPublicPaths()).toContain(m[1])
  })
  it('privacy page names the model host', () => {
    expect(seoForPath('/privacy', site)!.bodyHtml).toContain('huggingface.co')
  })
  it('privacy page discloses Google Analytics while index.html loads it, with consent defaults first', () => {
    const html = readFileSync(resolve(__dirname, '../../index.html'), 'utf8')
    const privacy = seoForPath('/privacy', site)!.bodyHtml
    if (html.includes('firebase-analytics')) {
      expect(privacy).toContain('Google Analytics')
      expect(privacy).toContain('_ga')
      expect(privacy).toContain('tools.google.com/dlpage/gaoptout')
      const consentAt = html.indexOf("gtag('consent', 'default'")
      expect(consentAt, 'consent defaults missing from index.html').toBeGreaterThan(-1)
      expect(consentAt).toBeLessThan(html.indexOf('firebase-analytics'))
      for (const region of ['DE', 'FR', 'GB', 'CH', 'NO']) expect(html).toContain(`'${region}'`)
    }
  })
  it('publishes unique blog routes with more than 800 words of article text', () => {
    expect(new Set(blogPosts.map((post) => post.slug)).size).toBe(blogPosts.length)
    expect(new Set(blogPosts.map((post) => post.toolSlug)).size).toBe(blogPosts.length)
    for (const post of blogPosts) {
      expect(blogPostWordCount(post), post.slug).toBeGreaterThan(800)
      expect(toolBySlug(post.toolSlug), post.slug).toBeDefined()
      const seo = seoForPath(`/blog/${post.slug}`, site)!
      expect(seo.ogType).toBe('article')
      expect(seo.ogImageWidth).toBe(1200)
      expect(seo.ogImageHeight).toBe(675)
      expect(seo.jsonLd.map((block) => block['@type'])).toContain('BlogPosting')
      expect(seo.bodyHtml).toContain(`href="/${post.toolSlug}"`)
      expect(seo.bodyHtml).toContain(`src="${post.image}"`)
    }
  })
  it('credits a named author and uses valid, unique-per-image blog metadata', () => {
    expect(new Set(blogPosts.map((post) => post.image)).size).toBe(blogPosts.length)
    for (const post of blogPosts) {
      expect(post.publishedAt, post.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(post.publishedAt)), post.slug).toBe(false)
      expect(post.imageAlt.length, post.slug).toBeGreaterThan(20)
      const seo = seoForPath(`/blog/${post.slug}`, site)!
      const article = seo.jsonLd.find((block) => block['@type'] === 'BlogPosting')!
      expect(article.author).toMatchObject({ '@type': 'Person', name: BLOG_AUTHOR.name, url: BLOG_AUTHOR.linkedin })
      expect(seo.bodyHtml).toContain(BLOG_AUTHOR.name)
      expect(article.datePublished).toBe(post.publishedAt)
      if (post.updatedAt) {
        expect(post.updatedAt, post.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(post.updatedAt > post.publishedAt, `${post.slug} updatedAt must be after publishedAt`).toBe(true)
        expect(article.dateModified).toBe(post.updatedAt)
        expect(seo.bodyHtml).toContain(`Updated <time datetime="${post.updatedAt}">`)
        expect(lastModifiedFor(`/blog/${post.slug}`)).toBe(post.updatedAt)
      } else {
        expect(article.dateModified).toBe(post.publishedAt)
        expect(seo.bodyHtml).not.toContain('Updated <time')
      }
    }
  })
})
