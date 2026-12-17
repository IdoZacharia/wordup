// Home screen: level, streak, learned/due counts, game cards, navigation.
import { h, clear } from '../ui.js';
import { t, pick, getLang } from '../i18n.js';
import { GAMES } from '../games/index.js';
import { levelLabel, round1, summarize, currentStreak, dayIndex } from '../engine.js';
import { unseenWords, waitingAtLevel } from '../learn.js';

export function homeScreen(container, ctx, { scrollTo = null } = {}) {
  const p = ctx.state.progress;
  const today = dayIndex();
  const sum = summarize(ctx.words, p.stats, today);
  const streak = currentStreak(p.streak, today);
  const pct = Math.round(((p.skill - 1) / 5) * 100);
  const waiting = waitingAtLevel(ctx.words, p);

  const stat = (icon, value, label) =>
    h('div', { class: 'stat' }, h('div', { class: 'stat-icon', 'aria-hidden': 'true' }, icon), h('div', { class: 'stat-val' }, String(value)), h('div', { class: 'stat-label' }, label));

  const langBtn = h('button', {
    class: 'btn small ghost lang-toggle', type: 'button', 'aria-label': t('language'),
    onclick: () => ctx.setLang(getLang() === 'he' ? 'en' : 'he'),
  }, getLang() === 'he' ? 'English' : 'עברית');

  clear(container).append(
    h('div', { class: 'screen home' },
      h('header', { class: 'home-head' }, h('h1', { class: 'brand' }, 'WordUp'), langBtn),
      h('button', { class: 'card learn-hero', type: 'button', onclick: () => ctx.go('/learn') },
        h('span', { class: 'learn-hero-icon', 'aria-hidden': 'true' }, '🌱'),
        h('span', { class: 'game-text' },
          h('strong', null, t('learnTitle')),
          h('span', { class: 'learn-hero-sub' }, waiting ? t('learnCardWaiting', { n: waiting }) : (unseenWords(ctx.words, p).length ? t('learnCardNone') : t('learnNoneAtAll'))))),
      h('section', { class: 'card level-card' },
        h('div', { class: 'level-main' },
          h('div', { class: 'cefr', dir: 'ltr' }, levelLabel(p.skill)),
          h('div', null, h('div', { class: 'muted' }, t('yourLevel')), h('div', { class: 'level-num', dir: 'ltr' }, `${round1(p.skill).toFixed(1)} / 6`))),
        h('div', { class: 'meter', role: 'img', 'aria-label': `${pct}%` }, h('div', { class: 'fill', style: `width:${pct}%` }))),
      h('section', { class: 'stats' },
        stat('\uD83D\uDD25', streak, t('streak')),
        stat('\u2705', sum.learned, t('learned')),
        stat('\u23F0', sum.due, t('dueToday'))),
      p.placed ? null : h('section', { class: 'card banner' },
        h('div', null, h('strong', null, t('placementTitle')), h('div', { class: 'muted' }, t('placementDesc'))),
        h('button', { class: 'btn primary', type: 'button', onclick: () => ctx.go('/placement') }, t('placementStart'))),
      h('h2', { class: 'section-title', id: 'games' }, t('games')),
      h('section', { class: 'game-cards' }, GAMES.map((g) =>
        h('button', { class: 'card game-card', type: 'button', onclick: () => ctx.go('/game/' + g.id) },
          h('span', { class: 'game-icon', 'aria-hidden': 'true' }, g.icon),
          h('span', { class: 'game-text' }, h('strong', null, pick(g.title)), h('span', { class: 'muted' }, pick(g.desc)))))),
      h('section', { class: 'nav-row' },
        navBtn('\uD83D\uDCDD', t('myWords'), () => ctx.go('/words')),
        navBtn('\uD83D\uDCCA', t('progress'), () => ctx.go('/progress')),
        navBtn('\u2699\uFE0F', t('settings'), () => ctx.go('/settings')))));
  if (scrollTo === 'games') container.querySelector('#games')?.scrollIntoView({ block: 'start' });
}

const navBtn = (icon, label, onclick) =>
  h('button', { class: 'card nav-btn', type: 'button', onclick }, h('span', { 'aria-hidden': 'true' }, icon), h('span', null, label));
