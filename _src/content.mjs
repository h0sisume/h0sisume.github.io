// Add content here, then run "node _src/build.mjs". Entries may specify a stable slug.
import { comp1021 } from './comp1021/index.mjs';
import { comp2011 } from './comp2011/index.mjs';
import { comp2012 } from './comp2012/index.mjs';
import { comp2211 } from './comp2211/index.mjs';
import { comp2711 } from './comp2711/index.mjs';
import { comp2611 } from './comp2611/index.mjs';
import { comp3111 } from './comp3111/index.mjs';
import { comp3511 } from './comp3511/index.mjs';
import { comp5212 } from './comp5212/index.mjs';
import { comp5621 } from './comp5621/index.mjs';
import { math1013 } from './math1013/index.mjs';
import { math1014 } from './math1014/index.mjs';
import { math2023 } from './math2023/index.mjs';
import { math2043 } from './math2043/index.mjs';
import { math2421 } from './math2421/index.mjs';
import { math2121 } from './math2121/index.mjs';
import { math3043 } from './math3043/index.mjs';
import { math3312 } from './math3312/index.mjs';
import { math4223 } from './math4223/index.mjs';
import { elec1100 } from './elec1100/index.mjs';
import { physics } from './phys1112-phys1114/index.mjs';
import { cantonese } from './cantonese/index.mjs';
import { academicEnglish } from './lang1402-lang1407/index.mjs';
import { japanese } from './japanese/index.mjs';

export const profile = {
  name: 'HOSISUME',
  handle: 'h0sisume',
  avatar: 'assets/avatar.jpg',
  greeting: 'Welcome to my little universe!',
  github: 'https://github.com/h0sisume',
};

const subject = (title, icon, children = []) => ({ title, icon, children, empty: 'No courses yet.' });
const skill = (title, icon, children = [], slug) => ({ title, icon, children, slug, empty: 'No topics yet.' });
const topic = (title, icon) => ({ title, icon, indexOnly: true });
const collection = (title, icon, works = []) => ({ title, icon, works });

export const home = {
  title: 'Home',
  children: [
    {
      title: 'Academy',
      children: [
        subject('COMP', 'terminal', [comp1021, comp2011, comp2012, comp2211, comp2611, comp2711, comp3111, comp3511, comp5212, comp5621]),
        subject('MATH', 'sigma', [math1013, math1014, math2023, math2043, math2121, math2421, math3043, math3312, math4223]),
        subject('Others', 'folder', [elec1100, physics, subject('LANG', 'languages', [cantonese, japanese, academicEnglish])]),
      ],
    },
    {
      title: 'Idea',
      children: [
        { title: 'Idea 1', icon: 'bulb', html: '' },
        { title: 'Idea 2', icon: 'bulb', html: '' },
      ],
    },
    {
      title: 'Utilities',
      children: [
        skill('Front End', 'browser', [
          topic('HTML&CSS', 'markup'),
          topic('JavaScript', 'javascript'),
          topic('React', 'react'),
          topic('Next.js', 'next'),
          topic('Vue.js', 'vue'),
        ]),
        skill('Back End', 'server', [
          topic('Next.js', 'next'),
          topic('Spring', 'spring'),
          topic('Node.js', 'node'),
        ]),
        skill('Database', 'database', [
          topic('PostgreSQL', 'database'),
          topic('Redis', 'layers'),
          topic('Prisma', 'prism'),
        ]),
        skill('Other', 'folder', [
          topic('TypeScript', 'typescript'),
          topic('Vercel', 'vercel'),
          topic('Git', 'git'),
          topic('Docker', 'docker'),
          topic('Android', 'android'),
        ], 'others'),
      ],
    },
    {
      title: 'Extension',
      groups: [
        { title: 'Contact', links: [] },
        { title: 'External links', links: [{ title: 'GitHub', href: profile.github, icon: 'github' }] },
      ],
    },
    {
      title: 'Otaku',
      children: [
        { title: 'Anime', icon: 'film', gallery: 'anime' },
        { title: 'Manga & Novel', slug: 'manga', icon: 'book', gallery: 'manga' },
        { title: 'Game', icon: 'game', gallery: 'game' },
        collection('Music', 'music'),
        { title: 'Others', icon: 'folder', children: [
          { title: 'Characters', icon: 'portrait', gallery: 'characters' },
        ] },
      ],
    },
  ],
};
