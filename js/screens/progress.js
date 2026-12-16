// Progress screen: words by box, accuracy, difficult words.
import { h, clear, en, he, screenHeader } from '../ui.js';
import { t } from '../i18n.js';
import { summarize, difficultWords, levelLabel, round1, dayIndex } from '../engine.js';

export function progressScreen(container, ctx) {
  const p = ctx.state.progress;
  const sum = summarize(ctx.words, p.stats, dayIndex());
  const max = Math.max(1, ...sum.byBox);
  const acc = p.totals.answered ? Math.round((p.totals.correct / p.totals.answered) * 100) : 0;
  const hard = difficultWords(ctx.words, p.stats, 15);

  const boxRow = (i) =>
    h('div', { class: 'box-row' },
      h('span', { class: 'box-label' }, i === 0 ? t('boxNew') : t('boxN', { n: i })),
      h('div', { class: 'meter' }, h('div', { class: 'fill box' + i, style: `width:${(sum.byBox[i] / max) * 100}%` })),
      h('strong', { class: 'box-count' }, String(sum.byBox[i])));

  clear(container).append(
    h('div', { class: 'screen' },
      screenHeader(t('progress'), () => ctx.go('/')),
      h('section', { class: 'card pad' },
        h('div', { class: 'stat-row' }, h('span', null, t('yourLevel')), h('strong', { dir: 'ltr' }, `${levelLabel(p.skill)} \u00B7 ${round1(p.skill).toFixed(1)}`)),
        h('div', { class: 'stat-row' }, h('span', null, t('accuracy')), h('strong', null, `${acc}%`)),
        h('div', { class: 'stat-row' }, h('span', null, t('totalAnswers')), h('strong', null, String(p.totals.answered))),
        h('div', { class: 'stat-row' }, h('span', null, t('learned')), h('strong', null, `${sum.learned} / ${sum.total}`)),
        h('div', { class: 'stat-row' }, h('span', null, t('dueToday')), h('strong', null, String(sum.due)))),
      h('h2', { class: 'section-title' }, t('wordsByBox')),
      h('section', { class: 'card pad' }, [0, 1, 2, 3, 4, 5].map(boxRow)),
      h('h2', { class: 'section-title' }, t('difficultWords')),
      h('section', { class: 'card pad' },
        hard.length
          ? h('ul', { class: 'plain-list' }, hard.map(({ word, stat }) =>
              h('li', { class: 'diff-item' },
                h('span', null, en(word.en), ' \u2014 ', he(word.he.join(' / '))),
                h('span', { class: 'badge' }, t('wrongCount', { n: stat.wrong })))))
          : h('p', { class: 'muted' }, t('noDifficult')))));
}
