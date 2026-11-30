import Instagram from '@/components/social-icons/instagram'
import Spotify from '@/components/social-icons/spotify'
import Threads from '@/components/social-icons/threads'
import Twitter from '@/components/social-icons/twitter'
import YouTube from '@/components/social-icons/youtube'
import LinkedIn from '@/components/social-icons/linked-in'
import GitHub from '@/components/social-icons/github'

export type SocialPlatform = {
	name: string
	icon: any
	handle: string
	url: string
	color?: string
	stats?: string
	statLabel?: string
}

export const socialPlatforms: SocialPlatform[] = [
	{
		name: 'Threads',
		icon: Threads,
		handle: '@adictonator',
		stats: '300',
		statLabel: 'Thriends?',
		url: 'https://www.threads.com/@adictonator',
		color: 'group-hover/social:text-neutral-600',
	},

	{
		name: 'X',
		icon: Twitter,
		handle: '@adictonator',
		stats: '300',
		statLabel: 'Followers',
		url: 'https://x.com/adictonator',
		color: 'group-hover/social:text-neutral-600',
	},
	{
		name: 'LinkedIn',
		icon: LinkedIn,
		handle: '-abs-',
		stats: '500',
		statLabel: 'Connections',
		url: 'https://www.linkedin.com/in/-abs-',
		color: 'group-hover/social:text-sky-600',
	},
	{
		name: 'GitHub',
		icon: GitHub,
		handle: 'adictonator',
		url: 'https://github.com/adictonator',
		color: 'group-hover/social:text-neutral-600',
	},
	{
		name: 'YouTube',
		icon: YouTube,
		handle: '@lazycodelab',
		stats: '215',
		statLabel: 'Subscribers',
		url: 'https://www.youtube.com/@lazycodelab',
		color: 'group-hover/social:text-red-700',
	},
	{
		name: 'Instagram',
		icon: Instagram,
		handle: '@lazycodelab',
		stats: '250',
		statLabel: 'Followers',
		url: 'https://www.instagram.com/lazycodelab',
		color: 'group-hover/social:text-fuchsia-600',
	},
]

export interface SpotifyPlaylistProps {
	name: string
	url: string
	tracks: string
	followers: number
}

//export interface SpotifyPlaylist {
//	name: string
//	url: string
//	tracks: string
//	followers: number
//}

//export interface SpotifyPlaylistProps {
//	playlists: SpotifyPlaylist[]
//}

export const spotifyData = {
	name: 'Spotify',
	icon: Spotify,
	url: 'https://open.spotify.com/user/lvkvexq7bztp62prc1w1j2gn7',
	color: 'group-hover/social:text-emerald-600',
	playlists: [
		{
			name: 'stabilizers',
			followers: 3,
			tracks: '250+',
			url: 'https://open.spotify.com/playlist/0bqEPoeBZsdUtejKYqSXl0?si=af2bb77a39c049f1',
		},
		{
			name: 'the end',
			followers: 10,
			tracks: '150+',
			url: 'https://open.spotify.com/playlist/4KMuon88haDvsEoxNCtGGy?si=f9a4e12faa694717',
		},
		{
			name: 'yearning',
			followers: 4,
			tracks: '150+',
			url: 'https://open.spotify.com/playlist/3mClFbeKwcIhqhGuy3PMsj?si=86b1441f5b5144c0',
		},
		{
			name: 'bollytalgia',
			followers: 1,
			tracks: '100+',
			url: 'https://open.spotify.com/playlist/0NZIL7tcSPaSqScxt3mDVo?si=049c3eedd6c646c7',
		},
	] as SpotifyPlaylistProps[],
}
