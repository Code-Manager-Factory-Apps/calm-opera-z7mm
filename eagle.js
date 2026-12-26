import { EAGLE_STORY } from './stories/eagle.js';

const STORAGE_KEY = 'eagle-golden-v1';
const MUTE_KEY = 'eagle-muted-v1';

let audioCtx = null;
let muted = false;

try {
  muted = localStorage.getItem(MUTE_KEY) === '1';
} catch {
  muted = false;
}

function getAudioContext() {
  if (muted || typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'triangle', peak = 0.06, delay = 0, endFreq = null) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playClick() {
  playTone(280, 0.055, 'triangle', 0.045, 0, 170);
}

function playVictorySwell() {
  playTone(220, 0.35, 'triangle', 0.05, 0);
  playTone(277.18, 0.38, 'triangle', 0.05, 0.08);
  playTone(329.63, 0.45, 'triangle', 0.06, 0.16);
}

function playDefeatLow() {
  playTone(146.83, 0.42, 'sine', 0.06, 0, 110);
}

function clampStat(val) {
  return Math.max(0, Math.min(100, Math.round(val)));
}

function freshState() {
  return {
    i: 0,
    stats: { ...EAGLE_STORY.initial },
    flags: {},
    phase: 'read',
    result: null,
    end: null,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !Number.isInteger(parsed.i) ||
      parsed.i < 0 ||
      parsed.i >= EAGLE_STORY.chapters.length ||
      !['read', 'result', 'end'].includes(parsed.phase)
    ) {
      return freshState();
    }
    const stats = {};
    for (const key of EAGLE_STORY.stats) {
      const val = parsed.stats?.[key];
      stats[key] = typeof val === 'number' && Number.isFinite(val) ? clampStat(val) : EAGLE_STORY.initial[key];
    }
    const flags = {};
    if (parsed.flags && typeof parsed.flags === 'object') {
      for (const [k, v] of Object.entries(parsed.flags)) {
        if (v === true) flags[k] = true;
      }
    }
    return {
      i: parsed.i,
      stats,
      flags,
      phase: parsed.phase,
      result: parsed.phase === 'result' && parsed.result ? parsed.result : null,
      end: parsed.phase === 'end' && Number.isInteger(parsed.end) ? parsed.end : null,
    };
  } catch {
    return freshState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function hasProgress(state) {
  return state.i > 0 || state.phase !== 'read' || Object.keys(state.flags).length > 0;
}

function signed(val) {
  const n = Number(val) || 0;
  return `${n > 0 ? '+' : '−'}${Math.abs(n)}`;
}

function formatDeltas(delta) {
  if (!delta || typeof delta !== 'object') return '';
  return Object.entries(delta)
    .filter(([, v]) => Number(v) !== 0)
    .map(([k, v]) => `${k} ${signed(v)}`)
    .join(' · ');
}

function meetsRequirement(choice, state) {
  if (choice.requiresFlag && !state.flags?.[choice.requiresFlag]) return false;
  if (!choice.requires) return true;
  const current = state.stats[choice.requires.stat] ?? 0;
  return current >= choice.requires.min;
}

function resolveEnding(state) {
  for (let idx = 0; idx < EAGLE_STORY.endings.length; idx++) {
    const ending = EAGLE_STORY.endings[idx];
    if (typeof ending.when === 'function') {
      if (ending.when(state)) return idx;
    } else {
      return idx;
    }
  }
  return EAGLE_STORY.endings.length - 1;
}

function appendParagraphs(container, text) {
  String(text || '')
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean)
    .forEach((part) => {
      const p = document.createElement('p');
      p.textContent = part.trim();
      container.append(p);
    });
}

function mountEagle(root) {
  let state = loadState();
  let showResumeBanner = hasProgress(state) && state.phase !== 'end';

  function applyChoice(index) {
    if (state.phase !== 'read') return false;
    const chapter = EAGLE_STORY.chapters[state.i];
    if (!chapter || !chapter.choices[index]) return false;
    const choice = chapter.choices[index];
    if (!meetsRequirement(choice, state)) return false;

    playClick();

    const nextStats = { ...state.stats };
    const actualDelta = {};
    if (choice.delta) {
      for (const [stat, change] of Object.entries(choice.delta)) {
        if (!(stat in nextStats)) continue;
        const prev = nextStats[stat];
        const next = clampStat(prev + change);
        const diff = next - prev;
        nextStats[stat] = next;
        if (diff !== 0) actualDelta[stat] = diff;
      }
    }

    const nextFlags = { ...state.flags };
    if (Array.isArray(choice.flags)) {
      for (const f of choice.flags) {
        if (f) nextFlags[f] = true;
      }
    }

    state = {
      i: state.i,
      stats: nextStats,
      flags: nextFlags,
      phase: 'result',
      result: {
        text: choice.outcome,
        delta: actualDelta,
        selectedIndex: index,
      },
      end: null,
    };
    showResumeBanner = false;
    saveState(state);
    render();
    return true;
  }

  function advanceStory() {
    if (state.phase !== 'result') return false;
    playClick();

    if (state.i + 1 < EAGLE_STORY.chapters.length) {
      const nextIndex = state.i + 1;
      state = {
        i: nextIndex,
        stats: { ...state.stats },
        flags: { ...state.flags },
        phase: 'read',
        result: null,
        end: null,
      };
      if ([6, 10, 14, 16].includes(nextIndex)) {
        playVictorySwell();
      }
    } else {
      const endIndex = resolveEnding(state);
      const ending = EAGLE_STORY.endings[endIndex];
      state = {
        i: state.i,
        stats: { ...state.stats },
        flags: { ...state.flags },
        phase: 'end',
        result: null,
        end: endIndex,
      };
      if (['broken-vine-staff', 'tribunes-reckoning'].includes(ending?.id)) {
        playDefeatLow();
      } else {
        playVictorySwell();
      }
    }

    saveState(state);
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
    return true;
  }

  function resetStory(requireConfirm = false) {
    if (requireConfirm && hasProgress(state)) {
      if (!window.confirm('Start a new campaign and overwrite your saved progress?')) {
        return;
      }
    }
    playClick();
    state = freshState();
    showResumeBanner = false;
    saveState(state);
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function render() {
    root.replaceChildren();

    // HUD
    const hud = document.createElement('section');
    hud.className = 'eagle-hud';
    hud.setAttribute('aria-label', 'Campaign Status');

    const hudTop = document.createElement('div');
    hudTop.className = 'eagle-hud-top';

    const rankBlock = document.createElement('div');
    rankBlock.className = 'eagle-rank-block';
    const counter = document.createElement('span');
    counter.className = 'eagle-chapter-counter';
    counter.id = 'chapter-counter';
    counter.textContent =
      state.phase === 'end'
        ? `Campaign Complete · ${EAGLE_STORY.chapters.length} Chapters`
        : `Chapter ${state.i + 1} of ${EAGLE_STORY.chapters.length}`;

    const rankLabel = document.createElement('span');
    rankLabel.className = 'eagle-rank-label';
    rankLabel.textContent = `Rank: ${EAGLE_STORY.rankFor(state)}`;
    rankBlock.append(counter, rankLabel);

    const controls = document.createElement('div');
    controls.className = 'eagle-controls';

    const muteBtn = document.createElement('button');
    muteBtn.type = 'button';
    muteBtn.id = 'mute-toggle';
    muteBtn.className = 'eagle-btn-sm';
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.textContent = muted ? 'Sound: Off' : 'Sound: On';
    muteBtn.addEventListener('click', () => {
      muted = !muted;
      try {
        localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
      } catch {
        // ignore
      }
      if (!muted) playClick();
      render();
    });

    const newBtn = document.createElement('button');
    newBtn.type = 'button';
    newBtn.id = 'new-story-btn';
    newBtn.className = 'eagle-btn-sm';
    newBtn.textContent = 'New Story';
    newBtn.addEventListener('click', () => resetStory(true));

    controls.append(muteBtn, newBtn);
    hudTop.append(rankBlock, controls);

    const statsGrid = document.createElement('div');
    statsGrid.className = 'eagle-stats-grid';
    statsGrid.id = 'stats-grid';
    for (const statName of EAGLE_STORY.stats) {
      const box = document.createElement('div');
      box.className = 'eagle-stat';
      box.dataset.stat = statName;
      const nameEl = document.createElement('span');
      nameEl.className = 'eagle-stat-name';
      nameEl.textContent = statName;
      const valEl = document.createElement('strong');
      valEl.className = 'eagle-stat-val';
      valEl.textContent = String(state.stats[statName] ?? 0);
      box.append(nameEl, valEl);
      statsGrid.append(box);
    }

    hud.append(hudTop, statsGrid);
    root.append(hud);

    // Optional Resume Banner
    if (showResumeBanner) {
      const banner = document.createElement('div');
      banner.className = 'eagle-resume-banner';
      banner.id = 'resume-banner';
      const msg = document.createElement('p');
      msg.className = 'eagle-resume-text';
      msg.textContent = `Saved campaign restored at Chapter ${state.i + 1}.`;
      const actions = document.createElement('div');
      actions.className = 'eagle-resume-actions';

      const contBtn = document.createElement('button');
      contBtn.type = 'button';
      contBtn.className = 'eagle-btn-sm';
      contBtn.textContent = 'Continue';
      contBtn.addEventListener('click', () => {
        showResumeBanner = false;
        render();
      });

      const restartBannerBtn = document.createElement('button');
      restartBannerBtn.type = 'button';
      restartBannerBtn.className = 'eagle-btn-sm';
      restartBannerBtn.textContent = 'New Story';
      restartBannerBtn.addEventListener('click', () => resetStory(true));

      actions.append(contBtn, restartBannerBtn);
      banner.append(msg, actions);
      root.append(banner);
    }

    // Main Scene Card
    const scene = document.createElement('article');
    scene.className = 'eagle-scene';
    scene.id = 'scene';

    const ornament = document.createElement('div');
    ornament.className = 'eagle-ornament';
    ornament.setAttribute('aria-hidden', 'true');
    ornament.innerHTML =
      '<span class="eagle-ornament-line"></span>' +
      '<svg viewBox="0 0 24 24"><path d="M12 2l2.4 5.2L20 8l-4 3.9.9 5.6L12 14.8 7.1 17.5 8 11.9 4 8l5.6-.8z"/></svg>' +
      '<span class="eagle-ornament-line"></span>';
    scene.append(ornament);

    if (state.phase === 'end') {
      const ending = EAGLE_STORY.endings[state.end] || EAGLE_STORY.endings[0];
      const badge = document.createElement('span');
      badge.className = 'eagle-ending-badge';
      badge.textContent = 'Final Reckoning';

      const title = document.createElement('h1');
      title.className = 'eagle-title';
      title.id = 'chapter-title';
      title.textContent = ending.title;

      const prose = document.createElement('div');
      prose.className = 'eagle-prose';
      prose.id = 'ending-prose';
      appendParagraphs(prose, ending.text);

      const endActions = document.createElement('div');
      endActions.className = 'eagle-end-actions';

      const replayBtn = document.createElement('button');
      replayBtn.type = 'button';
      replayBtn.id = 'replay-btn';
      replayBtn.className = 'eagle-primary-btn';
      replayBtn.textContent = 'Replay';
      replayBtn.addEventListener('click', () => resetStory(false));

      const restartBtn = document.createElement('button');
      restartBtn.type = 'button';
      restartBtn.id = 'restart-btn';
      restartBtn.className = 'eagle-secondary-btn';
      restartBtn.textContent = 'Restart';
      restartBtn.addEventListener('click', () => resetStory(false));

      endActions.append(replayBtn, restartBtn);
      scene.append(badge, title, prose, endActions);
    } else {
      const chapter = EAGLE_STORY.chapters[state.i];
      const title = document.createElement('h1');
      title.className = 'eagle-title';
      title.id = 'chapter-title';
      title.textContent = chapter.title;

      const prose = document.createElement('div');
      prose.className = 'eagle-prose';
      prose.id = 'chapter-prose';
      const bodyText =
        typeof chapter.dynamicText === 'function' ? chapter.dynamicText(state) : chapter.text(state);
      appendParagraphs(prose, bodyText);
      scene.append(title, prose);

      const choicesWrap = document.createElement('div');
      choicesWrap.className = 'eagle-choices';
      choicesWrap.id = 'choices';

      chapter.choices.forEach((choice, idx) => {
        const allowed = meetsRequirement(choice, state);
        const isSelected = state.phase === 'result' && state.result?.selectedIndex === idx;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'eagle-choice';
        btn.dataset.choiceIndex = String(idx);
        btn.setAttribute('aria-pressed', String(isSelected));
        btn.disabled = !allowed || state.phase === 'result';

        const labelSpan = document.createElement('span');
        labelSpan.textContent = choice.label;
        btn.append(labelSpan);

        const hintSpan = document.createElement('span');
        hintSpan.className = 'eagle-choice-hint';
        const tags = [];
        if (choice.requiresFlag) {
          tags.push(`[${choice.requiresFlagLabel || choice.requiresFlag}]`);
        }
        if (choice.requires) {
          tags.push(`[${choice.requires.stat} ${choice.requires.min}]`);
        }
        if (tags.length > 0) {
          const reqTag = tags.join(' ');
          hintSpan.textContent = allowed
            ? `${reqTag} ${choice.hint || ''}`.trim()
            : `${reqTag} Requirement unmet — ${choice.hint || ''}`.trim();
        } else {
          hintSpan.textContent = choice.hint || '';
        }
        btn.append(hintSpan);

        btn.addEventListener('click', () => applyChoice(idx));
        choicesWrap.append(btn);
      });

      scene.append(choicesWrap);

      if (state.phase === 'result' && state.result) {
        const resultPanel = document.createElement('section');
        resultPanel.className = 'eagle-result';
        resultPanel.id = 'result-panel';
        resultPanel.setAttribute('aria-live', 'polite');

        const resHeading = document.createElement('h2');
        resHeading.className = 'eagle-result-heading';
        resHeading.textContent = 'Outcome';

        const resProse = document.createElement('div');
        resProse.className = 'eagle-result-prose';
        appendParagraphs(resProse, state.result.text);

        resultPanel.append(resHeading, resProse);

        const deltaLine = formatDeltas(state.result.delta);
        if (deltaLine) {
          const deltasEl = document.createElement('p');
          deltasEl.className = 'eagle-deltas';
          deltasEl.id = 'result-deltas';
          deltasEl.textContent = deltaLine;
          resultPanel.append(deltasEl);
        }

        const continueWrap = document.createElement('div');
        continueWrap.className = 'eagle-choices';
        const continueBtn = document.createElement('button');
        continueBtn.type = 'button';
        continueBtn.id = 'continue-btn';
        continueBtn.className = 'eagle-primary-btn';
        continueBtn.textContent =
          state.i === EAGLE_STORY.chapters.length - 1 ? 'See the Ending' : 'Continue';
        continueBtn.addEventListener('click', advanceStory);
        continueWrap.append(continueBtn);

        scene.append(resultPanel, continueWrap);
      }
    }

    root.append(scene);
  }

  // Expose read-only test hook
  window.__STORY__ = {
    getState() {
      return {
        chapterIndex: state.i,
        chapterCount: EAGLE_STORY.chapters.length,
        phase: state.phase,
        stats: { ...state.stats },
        flags: { ...state.flags },
        endIndex: state.end,
      };
    },
    choose(index) {
      return applyChoice(index);
    },
    advance() {
      return advanceStory();
    },
    getEndings() {
      return EAGLE_STORY.endings.map((e, idx) => ({
        index: idx,
        id: e.id,
        title: e.title,
        text: e.text,
      }));
    },
  };

  render();
}

const appRoot = document.querySelector('#app');
if (appRoot) {
  mountEagle(appRoot);
}
