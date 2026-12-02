const fs = require('fs')
const nodePath = require('path')
const matter = require('gray-matter')

const posts = (() => {
	const dir = nodePath.join(process.cwd(), 'content', 'blog')
	if (!fs.existsSync(dir)) return []

	return fs
		.readdirSync(dir)
		.filter(file => /\.mdx?$/.test(file))
		.map(file => {
			const { data } = matter(
				fs.readFileSync(nodePath.join(dir, file), 'utf8'),
			)
			return {
				route: `/blog/${file.replace(/\.mdx?$/, '')}`,
				status: data.status,
				lastmod: data.updated || data.date,
			}
		})
})()

// Real per-post lastmod, so crawlers aren't told every page changed on every
// build. Other routes get no lastmod at all: a build timestamp on every page
// is exactly the "changed on every build" signal that teaches Google to
// ignore the field for the whole sitemap.
const postDates = Object.fromEntries(
	posts
		.filter(post => post.lastmod)
		.map(post => [post.route, new Date(post.lastmod).toISOString()]),
)

// A local build renders drafts (see lib/mdx.ts) and public/sitemap-0.xml is
// committed — so exclude drafts here too, or a local build would stage draft
// URLs into the repo's sitemap.
const draftRoutes = posts
	.filter(post => post.status === 'draft')
	.map(post => post.route)

// /blog is noindex while every post is a draft (see app/blog/page.tsx), so it
// shouldn't be listed either. It comes back on the first build with a post.
const hasPublishedPosts = posts.some(post => post.status !== 'draft')

// Training and dataset crawlers, from AI Blackout's crawler list (see the
// robots.txt policies below for why AI search agents are left alone).
const aiTrainingBots = [
	'GPTBot',
	'ClaudeBot',
	'anthropic-ai',
	'Google-Extended',
	'GoogleOther',
	'Applebot-Extended',
	'meta-externalagent',
	'FacebookBot',
	'Bytespider',
	'TikTokSpider',
	'Amazonbot',
	'CCBot',
	'Diffbot',
	'ImagesiftBot',
	'Omgilibot',
	'Timpibot',
	'cohere-ai',
	'AI2Bot',
]

/** @type {import('next-sitemap').IConfig} */
module.exports = {
	siteUrl: 'https://adi.codes',
	generateRobotsTxt: true,
	sitemapSize: 5000,
	exclude: [
		'/icon.svg',
		'/api/*',
		'/feed.xml',
		'/404',
		'/_not-found',
		...draftRoutes,
		...(hasPublishedPosts ? [] : ['/blog']),
	],
	changefreq: 'weekly',
	priority: 0.7,
	transform: async (config, path) => {
		// Weight the pages recruiters should land on.
		const priorities = {
			'/': 1.0,
			'/projects': 0.9,
			'/blog': 0.8,
			'/graveyard': 0.5,
			'/license': 0.1,
		}
		return {
			loc: path,
			changefreq: path.startsWith('/blog/')
				? 'monthly'
				: config.changefreq,
			priority:
				priorities[path] ??
				(path.startsWith('/blog/') ? 0.7 : config.priority),
			lastmod: postDates[path],
		}
	},
	autoLastmod: false,
	robotsTxtOptions: {
		policies: [
			{ userAgent: '*', allow: '/' },
			// /license and ai.txt prohibit AI training, so say it where crawlers
			// actually look. Training and dataset bots only: AI search and
			// user-fetch agents (OAI-SearchBot, ChatGPT-User, Claude-SearchBot,
			// Claude-User, PerplexityBot, Perplexity-User) stay allowed, so
			// people asking an AI assistant about me still find this site.
			// One policy per bot: next-sitemap takes a single userAgent string.
			...aiTrainingBots.map(userAgent => ({ userAgent, disallow: '/' })),
		],
	},
}
