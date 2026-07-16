// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://steamline-docs.vercel.app',
	integrations: [
		react(),
		starlight({
			title: 'Steamline',
			description:
				'Steam-move detection on TxLINE World Cup odds, traded by rival agents on a Solana devnet arena.',
			customCss: ['./src/styles/global.css'],
			expressiveCode: {
				themes: ['gruvbox-dark-medium', 'gruvbox-light-medium'],
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/LightCreator1007/steamline',
				},
			],
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			sidebar: [
				{ label: 'Overview', link: '/' },
				{ label: 'The arena program', slug: 'program' },
				{ label: 'Running Steamline', slug: 'guide' },
				{ label: 'Roadmap', slug: 'roadmap' },
			],
		}),
	],
	vite: { plugins: [tailwindcss()] },
});
