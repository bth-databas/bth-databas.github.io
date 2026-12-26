// @ts-check
import { defineConfig } from 'astro/config';
import { remarkReadingTime } from './src/plugins/remark-reading-time.mjs';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom'
import mermaid from 'astro-mermaid';

// https://astro.build/config
export default defineConfig({
	site: 'https://bth-databas.github.io/',
	base: '/',
	markdown: {
		remarkPlugins: [remarkReadingTime],
	},
	integrations: [
		mermaid({
			theme: 'default',
			autoTheme: true,
		}),
		starlight({
			plugins: [
				starlightImageZoom(),
			],
			title: 'Kursen databas',
			favicon: 'favicon.png',
			logo: {
				//src: './src/assets/leaf_256x256.png',
				src: '@assets/leaf_256x256.png',
			},
			customCss: [
				'./src/styles/dbwebb.css',
			],
			editLink: {
				baseUrl: 'https://github.com/bth-databas/bth-databas.github.io/tree/main',
			},
			social: [
    			{ icon: 'github', label: 'GitHub', href: 'https://github.com/bth-databas/bth-databas.github.io' }
			],
			head: [
				{
				  tag: 'base',
				  attrs: {
					href: ''
				  }
				}
			],
			sidebar: [
				{
					label: 'Introduktion',
					collapsed: true,
					items: [{ autogenerate: { directory: 'intro' } }],
				},
				{
					label: 'Labbmiljö',
					collapsed: true,
					items: [
						'labbmiljo',
						{
							label: 'Grunden',
							collapsed: true,
							items: [
								'labbmiljo/operativsystem',
								'labbmiljo/dator',
								'labbmiljo/webblasare',
								'labbmiljo/texteditor',
								'labbmiljo/terminal',
								'labbmiljo/terminal-windows',
								'labbmiljo/terminal-mac',
								'labbmiljo/terminal-linux',
								'labbmiljo/git',
								'labbmiljo/github',
								'labbmiljo/dotnet',
							],
						},
						{
							label: 'MariaDB',
							items: [
								'labbmiljo/mariadb',
								'labbmiljo/mariadb-windows-linux',
								'labbmiljo/mariadb-mac',
								'labbmiljo/mariadb-skapa-anvandare',
								'labbmiljo/mariadb-terminalklienten',
								'labbmiljo/mariadb-terminalklienten-mycnf',
								'labbmiljo/desktopklient',
								'labbmiljo/dbeaver',
								'labbmiljo/mysql-workbench',
							],
						},
					],
				},
				{
					label: 'Kursrepo',
					collapsed: true,
					items: [{ autogenerate: { directory: 'kursrepo' } }],
				},
				{
					label: 'Kmom01: Databas och SQL',
					collapsed: true,
					items: [
						{ label: 'Instruktion', slug: 'kmom01' },
						{
							label: 'Material',
							collapsed: true,
							items: [
								'kmom01/forelasning-introduktion-till-databaser-och-relations-databaser',
								'kmom01/ovning-world-database-with-select',
								'kmom01/ovning-dbeaver',
								'kmom01/uppgift-databasen-world',
							],
						},
					],
				},
				{
					label: 'Kmom02: SQL JOIN',
					collapsed: true,
					items: [
						{ label: 'Instruktion', slug: 'kmom02' },
						{
							label: 'Material',
							collapsed: true,
							items: [
								'kmom02/forelasning-sql-introduktion-och-exempel',
								'kmom02/ovning-world-database-join',
								'kmom02/ovning-world-database-aggregation',
								'kmom02/ovning-world-database-union',
								'kmom02/uppgift-join',
							],
						},
					],
				},
				{
					label: 'Kmom03: ER intro + CSharp',
					collapsed: true,
					items: [
						{ label: 'Instruktion', slug: 'kmom03' },
						{
							label: 'Material',
							collapsed: true,
							items: [
								'kmom03/forelasning-modellera-databas-faser-och-steg',
								'kmom03/kokbok-databasmodellering',
								'kmom03/ovning-classicmodels',
								'kmom03/ovning-csharp',
								'kmom03/uppgift-csharp',
							],
						},
					],
				},
				{
					label: 'Kmom04: ER konceptuell + Transaktioner',
					collapsed: true,
					items: [
						{ label: 'Instruktion', slug: 'kmom04' },
						{
							label: 'Material',
							collapsed: true,
							items: [
								'kmom04/forelasning-er-modellering-konceptuell-modellering',
								'kmom04/uppgift-er-konceptuell',
								'kmom04/ovning-skapa-databas',
								'kmom04/forelasning-transaktioner',
								'kmom04/ovning-transaktioner',
								'kmom04/uppgift-csharp',
							],
						},
					],
				},
				{
					label: 'Kmom05: ER logisk + Procedurer',
					collapsed: true,
					items: [
						{ label: 'Instruktion', slug: 'kmom05' },
						{
							label: 'Material',
							collapsed: true,
							items: [
								'kmom05/forelasning-er-modellering-logisk-modellering',
								'kmom05/ovning-normalisering',
								'kmom05/uppgift-er-logisk',
								'kmom05/forelasning-tidsstamplar',
								'kmom05/forelasning-lagrade-procedurer',
								'kmom05/ovning-lagrade-procedurer',
								'kmom05/uppgift-csharp',
							],
						},
					],
				},
				{
					label: 'Kmom06: ER fysisk + Triggers',
					collapsed: true,
					items: [
						{ label: 'Instruktion', slug: 'kmom06' },
						{
							label: 'Material',
							collapsed: true,
							items: [
								'kmom06/uppgift-er-fysisk',
								'kmom06/forelasning-trigger',
								'kmom06/ovning-triggers',
								'kmom06/uppgift-csharp',
							],
						},
					],
				},
				{
					label: 'Kmom07: Funktioner',
					collapsed: true,
					items: [
						{ label: 'Instruktion', slug: 'kmom07' },
						{
							label: 'Material',
							collapsed: true,
							items: [
								'kmom07/forelasning-funktioner',
								'kmom07/ovning-lagrade-funktioner',
								'kmom07/uppgift-eshop',
							],
						},
					],
				},
				{
					label: 'Kmom08: Index och prestanda',
					collapsed: true,
					items: [
						{ label: 'Instruktion', slug: 'kmom08' },
						{
							label: 'Material',
							collapsed: true,
							items: [
								'kmom08/forelasning-index-och-prestanda',
								'kmom08/ovning-index-och-prestanda',
								'kmom08/uppgift-eshop',
							],
						},
					],
				},
				{
					label: 'Kmom10: Projekt och examination',
					collapsed: true,
					items: [
						{ label: 'Instruktion', slug: 'kmom10' },
					],
				},
				{
					label: 'Studieguide',
					collapsed: true,
					items: [{ autogenerate: { directory: 'studieguide' } }],
				},
			],
		}),
	],
});
