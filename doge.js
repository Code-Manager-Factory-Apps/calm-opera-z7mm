import {
  CARDS,
  INITIAL_STATS,
  STAT_EXTREME_ENDINGS,
  STAT_KEYS,
  THEME_META,
  TOTAL_TURNS,
  resolveTermEnding,
} from './stories/doge.js';
import {
  isMuted,
  playBell,
  playCoin,
  playEnding,
  playFailure,
  playHorn,
  playQuill,
  playSnap,
  playSuccess,
  playSwipe,
  toggleMuted,
  unlockAudio,
} from './sound.js';

export const DOGE_STORAGE_KEY = 'doge-ledger-state-v1';

const CARD_MAP = new Map(CARDS.map((card) => [card.id, card]));

const THEME_ICONS = {
  scales: '<path d="M12 3v18M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0L5 8Zm14 0l-2.5 6a3 3 0 0 0 5 0L19 8ZM8 21h8"/>',
  seal: '<circle cx="12" cy="11" r="6"/><path d="M9 16.5 8 21l4-2 4 2-1-4.5"/>',
  lantern: '<path d="M9 7h6l1 10H8L9 7ZM10 4h4M12 2v2M7 20h10M12 10v4"/>',
  galley: '<path d="M3 15l3 4h12l3-4-9-2-9 2ZM12 3v10M12 4l6 6-6 1"/>',
  dome: '<path d="M5 19h14M6 19v-6a6 6 0 0 1 12 0v6M12 4v3M10 5h4"/>',
  crown: '<path d="M4 17l-1-9 5 4 4-6 4 6 5-4-1 9H4Zm0 3h16"/>',
  ledger: '<path d="M4 6c3-1.5 5.5-1.5 8 0 2.5-1.5 5-1.5 8 0v13c-3-1.5-5.5-1.5-8 0-2.5-1.5-5-1.5-8 0V6Zm8 0v13"/>',
};

function clamp(n, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

function romanYear(turn) {
  const yr = Math.floor(turn / 3) + 1;
  const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI'];
  return romans[yr - 1] || String(yr);
}

function hasPlayableReturnSlot(state, delay) {
  const newDue = state.turn + (delay || 6);
  if (newDue >= TOTAL_TURNS) return false;
  // Simulate FIFO queue consumption across remaining turns [state.turn + 1, TOTAL_TURNS - 1].
  const simQueue = state.queue
    .filter((item) => CARD_MAP.has(item.cardId))
    .map((item) => ({ dueTurn: item.dueTurn, isNew: false }));
  simQueue.push({ dueTurn: newDue, isNew: true });

  for (let t = state.turn + 1; t < TOTAL_TURNS; t++) {
    const dueIdx = simQueue.findIndex((item) => item.dueTurn <= t);
    if (dueIdx !== -1) {
      const [popped] = simQueue.splice(dueIdx, 1);
      if (popped.isNew) return true;
    }
  }
  return false;
}

function cardHasReturnSlots(card, state) {
  for (const side of [card.left, card.right]) {
    if (side?.queue && CARD_MAP.has(side.queue.cardId)) {
      if (!hasPlayableReturnSlot(state, side.queue.delay)) return false;
    }
  }
  return true;
}

function pickNextCard(state) {
  const dueIdx = state.queue.findIndex((item) => item.dueTurn <= state.turn && CARD_MAP.has(item.cardId));
  if (dueIdx !== -1) {
    const [due] = state.queue.splice(dueIdx, 1);
    return { cardId: due.cardId, reason: due.reason || 'An earlier decision' };
  }

  const hasLedger = (id) => state.ledger.some((entry) => entry.id === id);
  const matchesConditions = (card) => {
    if (card.requireFlags && !card.requireFlags.every((f) => state.flags[f])) return false;
    if (card.forbidFlags && card.forbidFlags.some((f) => state.flags[f])) return false;
    if (card.requireLedger && !hasLedger(card.requireLedger)) return false;
    if (!cardHasReturnSlots(card, state)) return false;
    return true;
  };

  let pool = CARDS.filter((card) => {
    if (card.isDelayedOnly) return false;
    if (state.seen.includes(card.id)) return false;
    if (state.turn < card.minTurn || state.turn > card.maxTurn) return false;
    return matchesConditions(card);
  });

  if (pool.length === 0) {
    pool = CARDS.filter((card) => !card.isDelayedOnly && !state.seen.includes(card.id) && matchesConditions(card));
  }
  if (pool.length === 0) {
    pool = CARDS.filter((card) => !card.isDelayedOnly && matchesConditions(card));
  }
  if (pool.length === 0) {
    pool = CARDS.filter((card) => !card.isDelayedOnly && !card.requireFlags && !card.forbidFlags);
  }

  const totalWeight = pool.reduce((sum, card) => sum + (card.weight || 1), 0);
  let r = Math.random() * totalWeight;
  for (const card of pool) {
    r -= card.weight || 1;
    if (r <= 0) return { cardId: card.id, reason: null };
  }
  return { cardId: pool[0].id, reason: null };
}

function createFreshState() {
  const state = {
    turn: 0,
    stats: { ...INITIAL_STATS },
    flags: {},
    ledger: [],
    queue: [],
    seen: [],
    currentCardId: null,
    currentReason: null,
    phase: 'card',
    lastOutcome: null,
    ending: null,
  };
  const first = pickNextCard(state);
  state.currentCardId = first.cardId;
  state.currentReason = first.reason;
  state.seen.push(first.cardId);
  return state;
}

function loadState() {
  try {
    const raw = localStorage.getItem(DOGE_STORAGE_KEY);
    if (!raw) return createFreshState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.stats) return createFreshState();
    if (parsed.phase === 'card' && !CARD_MAP.has(parsed.currentCardId)) {
      const next = pickNextCard(parsed);
      parsed.currentCardId = next.cardId;
      parsed.currentReason = next.reason;
    }
    return parsed;
  } catch {
    return createFreshState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(DOGE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function meetsRequirement(choice, stats) {
  if (!choice.requires) return true;
  const { stat, min } = choice.requires;
  return (stats[stat] ?? 0) >= min;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function playChoiceSound(choice, deltas, ended) {
  if (ended) {
    playEnding(ended.victory);
    return;
  }
  if (choice.ledger && choice.ledger.length > 0) {
    playQuill();
    return;
  }
  switch (choice.sound) {
    case 'coin':
      playCoin();
      return;
    case 'bell':
      playBell();
      return;
    case 'horn':
      playHorn();
      return;
    case 'success':
      playSuccess();
      return;
    case 'failure':
      playFailure();
      return;
    default:
      if (deltas.Treasury) playCoin();
      else playBell();
  }
}

function checkExtremeEnding(stats) {
  for (const key of STAT_KEYS) {
    if (stats[key] <= 0) return STAT_EXTREME_ENDINGS[key].low;
    if (stats[key] >= 100) return STAT_EXTREME_ENDINGS[key].high;
  }
  return null;
}

export function mountDoge(root) {
  let state = loadState();
  let modal = null; // null | 'chronicle' | 'menu' | 'howto'
  let confirmRestart = false;
  let gateMessage = '';

  const commitChoice = (side) => {
    if (state.phase !== 'card') return;
    const card = CARD_MAP.get(state.currentCardId);
    if (!card) return;
    const choice = side === 'left' ? card.left : card.right;
    if (!choice) return;

    if (!meetsRequirement(choice, state.stats)) {
      gateMessage = choice.requires.text;
      playSnap();
      render();
      const cardEl = root.querySelector('.decision-card');
      if (cardEl) cardEl.classList.add('is-blocked-shake');
      return;
    }

    gateMessage = '';
    const deltas = {};
    for (const key of STAT_KEYS) {
      const d = choice.effects?.[key] || 0;
      if (d !== 0) {
        const before = state.stats[key];
        const after = clamp(before + d);
        state.stats[key] = after;
        deltas[key] = after - before;
      }
    }

    if (choice.flagsSet) {
      for (const f of choice.flagsSet) state.flags[f] = true;
    }
    if (choice.flagsClear) {
      for (const f of choice.flagsClear) delete state.flags[f];
    }

    const newLedger = [];
    if (choice.ledger) {
      for (const item of choice.ledger) {
        const entry = { ...item, year: romanYear(state.turn) };
        if (!state.ledger.some((e) => e.id === entry.id)) {
          state.ledger.push(entry);
          newLedger.push(entry);
        }
      }
    }

    let queuedReason = null;
    if (choice.queue && CARD_MAP.has(choice.queue.cardId)) {
      state.queue.push({
        cardId: choice.queue.cardId,
        dueTurn: state.turn + (choice.queue.delay || 6),
        reason: choice.queue.reason || 'An earlier decision',
      });
      queuedReason = choice.queue.reason;
    }

    const extreme = checkExtremeEnding(state.stats);
    state.lastOutcome = {
      choiceLabel: choice.label,
      resultProse: choice.result,
      deltas,
      newLedger,
      queuedReason,
      forcedEnd: Boolean(extreme),
    };
    state.phase = 'result';
    if (extreme) {
      state.ending = extreme;
    }

    saveState(state);
    playChoiceSound(choice, deltas, extreme ? null : null);
    if (extreme) {
      playHorn();
    }
    render();
  };

  const advanceFromResult = () => {
    if (state.phase !== 'result') return;
    if (state.ending) {
      state.phase = 'end';
      saveState(state);
      playEnding(state.ending.victory);
      render();
      return;
    }

    state.turn += 1;
    if (state.turn >= TOTAL_TURNS) {
      state.ending = resolveTermEnding(state);
      state.phase = 'end';
      saveState(state);
      playEnding(state.ending.victory);
      render();
      return;
    }

    const next = pickNextCard(state);
    state.currentCardId = next.cardId;
    state.currentReason = next.reason;
    if (!state.seen.includes(next.cardId)) {
      state.seen.push(next.cardId);
    }
    state.phase = 'card';
    state.lastOutcome = null;
    saveState(state);
    render();
  };

  const restartGame = () => {
    state = createFreshState();
    modal = null;
    confirmRestart = false;
    gateMessage = '';
    saveState(state);
    playBell();
    render();
  };

  const attachSwipeHandlers = (cardEl, card) => {
    const leftStamp = cardEl.querySelector('.swipe-stamp-left');
    const rightStamp = cardEl.querySelector('.swipe-stamp-right');
    let dragging = false;
    let startX = 0;
    let dx = 0;

    cardEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      unlockAudio();
      dragging = true;
      startX = e.clientX;
      dx = 0;
      cardEl.classList.add('is-dragging');
      cardEl.classList.remove('is-animating');
      try {
        cardEl.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    });

    cardEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      const rot = dx * 0.045;
      const lift = Math.min(18, Math.abs(dx) * 0.06);
      cardEl.style.transform = `translate3d(${dx}px, ${lift}px, 0) rotate(${rot}deg)`;

      const progress = Math.min(1, Math.max(0, (Math.abs(dx) - 16) / 72));
      if (dx < -16) {
        leftStamp.style.opacity = String(progress);
        rightStamp.style.opacity = '0';
      } else if (dx > 16) {
        rightStamp.style.opacity = String(progress);
        leftStamp.style.opacity = '0';
      } else {
        leftStamp.style.opacity = '0';
        rightStamp.style.opacity = '0';
      }
    });

    const finishDrag = () => {
      if (!dragging) return;
      dragging = false;
      cardEl.classList.remove('is-dragging');
      const threshold = Math.min(95, cardEl.offsetWidth * 0.27);

      if (Math.abs(dx) >= threshold) {
        const side = dx < 0 ? 'left' : 'right';
        const choice = side === 'left' ? card.left : card.right;
        if (!meetsRequirement(choice, state.stats)) {
          cardEl.classList.add('is-animating');
          cardEl.style.transform = '';
          leftStamp.style.opacity = '0';
          rightStamp.style.opacity = '0';
          commitChoice(side);
          return;
        }
        cardEl.classList.add('is-animating');
        cardEl.style.transform = `translate3d(${dx < 0 ? -420 : 420}px, 24px, 0) rotate(${dx < 0 ? -16 : 16}deg)`;
        cardEl.style.opacity = '0';
        playSwipe();
        setTimeout(() => commitChoice(side), 150);
      } else {
        cardEl.classList.add('is-animating');
        cardEl.style.transform = '';
        leftStamp.style.opacity = '0';
        rightStamp.style.opacity = '0';
        if (Math.abs(dx) > 14) playSnap();
      }
    };

    cardEl.addEventListener('pointerup', finishDrag);
    cardEl.addEventListener('pointercancel', finishDrag);
  };

  const renderTopbar = () => {
    const bar = el('div', 'doge-topbar');
    const pill = el('div', 'turn-pill');
    const shownTurn = Math.min(state.turn + 1, TOTAL_TURNS);
    pill.innerHTML = `Year <strong>${romanYear(state.turn)}</strong> · Session ${shownTurn}/${TOTAL_TURNS}`;

    const actions = el('div', 'hud-actions');
    const chronBtn = el('button', 'hud-btn');
    chronBtn.type = 'button';
    chronBtn.textContent = 'Chronicle';
    const badge = el('span', 'hud-badge', String(state.ledger.length));
    chronBtn.append(badge);
    chronBtn.addEventListener('click', () => {
      unlockAudio();
      modal = 'chronicle';
      render();
    });

    const menuBtn = el('button', 'hud-btn', 'Menu');
    menuBtn.type = 'button';
    menuBtn.setAttribute('aria-label', 'Open game menu');
    menuBtn.addEventListener('click', () => {
      unlockAudio();
      confirmRestart = false;
      modal = 'menu';
      render();
    });

    actions.append(chronBtn, menuBtn);
    bar.append(pill, actions);
    return bar;
  };

  const renderStatsBar = () => {
    const bar = el('div', 'stats-bar');
    bar.setAttribute('aria-label', 'Republic statistics');
    for (const key of STAT_KEYS) {
      const val = state.stats[key];
      const cell = el('div', 'stat-cell');
      if (val <= 18 || val >= 82) cell.classList.add('is-danger');
      else if (val >= 65) cell.classList.add('is-high');

      const name = el('span', 'stat-name', key);
      const num = el('span', 'stat-val', String(val));
      const track = el('div', 'stat-track');
      const fill = el('div', 'stat-fill');
      fill.style.width = `${clamp(val)}%`;
      track.append(fill);
      cell.append(name, num, track);
      bar.append(cell);
    }
    return bar;
  };

  const renderCardStage = () => {
    const card = CARD_MAP.get(state.currentCardId);
    const wrap = document.createDocumentFragment();
    const stage = el('div', 'card-stage');
    const back = el('div', 'card-back');
    back.setAttribute('aria-hidden', 'true');

    const cardEl = el('article', 'decision-card');
    const themeInfo = THEME_META[card.theme] || THEME_META.council;

    const leftStamp = el('div', 'swipe-stamp swipe-stamp-left', `← ${card.left.label}`);
    const rightStamp = el('div', 'swipe-stamp swipe-stamp-right', `${card.right.label} →`);

    const head = el('div', 'card-head');
    const emblem = el('div', 'card-emblem');
    emblem.setAttribute('aria-hidden', 'true');
    emblem.innerHTML = `<svg viewBox="0 0 24 24">${THEME_ICONS[themeInfo.icon] || THEME_ICONS.ledger}</svg>`;
    const meta = el('div', 'card-meta');
    meta.append(el('span', 'card-theme', themeInfo.label), el('span', 'card-speaker', card.speaker));
    head.append(emblem, meta);

    cardEl.append(leftStamp, rightStamp, head);

    if (state.currentReason) {
      const banner = el('p', 'delay-banner', `Because of your decision on: ${state.currentReason}`);
      cardEl.append(banner);
    }

    cardEl.append(el('p', 'card-prompt', card.prompt));

    if (gateMessage) {
      cardEl.append(el('div', 'gate-toast', gateMessage));
    }

    const hints = el('div', 'swipe-hint-row');
    hints.append(el('span', '', '← Swipe left'), el('span', '', 'Swipe right →'));
    cardEl.append(hints);

    attachSwipeHandlers(cardEl, card);
    stage.append(back, cardEl);
    wrap.append(stage);

    const btns = el('div', 'choice-buttons');
    const makeBtn = (side, choice) => {
      const met = meetsRequirement(choice, state.stats);
      const btn = el('button', `choice-btn choice-btn-${side}`);
      btn.type = 'button';
      if (!met) btn.classList.add('is-locked');
      btn.append(
        el('span', 'choice-dir', side === 'left' ? '← Swipe Left' : 'Swipe Right →'),
        el('span', 'choice-label', choice.label)
      );
      if (choice.requires) {
        const req = el('span', `choice-req ${met ? 'is-met' : ''}`, choice.requires.text);
        btn.append(req);
      }
      btn.addEventListener('click', () => {
        unlockAudio();
        if (met) playSwipe();
        commitChoice(side);
      });
      return btn;
    };

    btns.append(makeBtn('left', card.left), makeBtn('right', card.right));
    wrap.append(btns);
    return wrap;
  };

  const renderResult = () => {
    const out = state.lastOutcome;
    const card = el('section', 'result-card');
    card.append(
      el('span', 'result-kicker', `Decision · ${out.choiceLabel}`),
      el('p', 'result-prose', out.resultProse)
    );

    const deltaRow = el('div', 'delta-list');
    const entries = Object.entries(out.deltas);
    if (entries.length === 0) {
      deltaRow.append(el('span', 'delta-pill', 'No stat change'));
    } else {
      for (const [k, v] of entries) {
        const sign = v > 0 ? `+${v}` : String(v).replace('-', '−');
        const pill = el('span', `delta-pill ${v > 0 ? 'is-pos' : 'is-neg'}`, `${k} ${sign}`);
        deltaRow.append(pill);
      }
    }
    card.append(deltaRow);

    if (out.newLedger && out.newLedger.length > 0) {
      for (const item of out.newLedger) {
        const note = el('div', 'result-note');
        const kind = item.type.charAt(0).toUpperCase() + item.type.slice(1);
        note.innerHTML = `<strong>${kind} recorded (${item.who}):</strong> ${item.summary}`;
        card.append(note);
      }
    }

    if (out.queuedReason) {
      const qNote = el('div', 'result-note');
      qNote.innerHTML = `<strong>Delayed consequence queued:</strong> ${out.queuedReason}`;
      card.append(qNote);
    }

    const cont = el('button', 'primary-btn', out.forcedEnd ? 'Face the Reckoning' : 'Continue');
    cont.type = 'button';
    cont.addEventListener('click', () => {
      unlockAudio();
      advanceFromResult();
    });
    card.append(cont);
    return card;
  };

  const renderEnding = () => {
    const end = state.ending;
    const card = el('section', 'ending-card');
    card.append(
      el('span', 'result-kicker', end.subtitle),
      el('h1', 'ending-title', end.title)
    );
    const why = el('div', 'ending-why');
    why.innerHTML = `<strong>Why you got this ending:</strong> ${end.why}`;
    card.append(why, el('p', 'ending-prose', end.prose));

    const actions = el('div', 'ending-actions');
    const again = el('button', 'primary-btn', 'Play Again');
    again.type = 'button';
    again.addEventListener('click', () => {
      unlockAudio();
      restartGame();
    });
    const lib = el('a', 'hud-btn', 'Back to Library');
    lib.href = './index.html';
    actions.append(again, lib);
    card.append(actions);
    return card;
  };

  const renderModal = () => {
    if (!modal) return null;
    const backdrop = el('div', 'doge-modal-backdrop');
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        modal = null;
        render();
      }
    });

    const box = el('div', 'doge-modal');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');

    const head = el('div', 'modal-head');
    const titleText =
      modal === 'chronicle'
        ? 'The Doge’s Chronicle'
        : modal === 'howto'
          ? 'How to Play'
          : 'Republic Menu';
    head.append(el('h2', 'modal-title', titleText));
    const closeBtn = el('button', 'modal-close', '×');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.addEventListener('click', () => {
      modal = null;
      render();
    });
    head.append(closeBtn);
    box.append(head);

    if (modal === 'chronicle') {
      if (state.ledger.length === 0) {
        box.append(el('p', 'howto-copy', 'No oaths, grudges, or favours have been inscribed yet. Your promises and slights will appear here and return to shape the republic.'));
      } else {
        const list = el('div', 'ledger-list');
        for (const entry of state.ledger) {
          const item = el('div', 'ledger-item');
          item.append(
            el('span', `ledger-tag is-${entry.type}`, `${entry.type} · ${entry.who} · Year ${entry.year}`),
            el('p', 'ledger-summary', entry.summary)
          );
          list.append(item);
        }
        box.append(list);
      }
    } else if (modal === 'howto') {
      box.append(
        el('p', 'howto-copy', 'You are elected Doge of Valmare for a fifteen-year term (45 sessions). Swipe each card left or right—or tap the choice buttons or press Left/Right arrow keys.'),
        el('p', 'howto-copy', 'Keep Treasury, Council, People, Fleet, and Faith between 1 and 99. If any pillar hits 0 or 100, your reign ends immediately.'),
        el('p', 'howto-copy', 'Loans, monopolies, and slights recorded in your Chronicle return seasons later as delayed consequences and decide which of the republic’s endings you earn.')
      );
      const backBtn = el('button', 'primary-btn', 'Back to Menu');
      backBtn.type = 'button';
      backBtn.addEventListener('click', () => {
        modal = 'menu';
        render();
      });
      box.append(backBtn);
    } else if (modal === 'menu') {
      const stack = el('div', 'menu-stack');
      const resumeBtn = el('button', 'primary-btn', 'Resume Reign');
      resumeBtn.type = 'button';
      resumeBtn.addEventListener('click', () => {
        modal = null;
        render();
      });

      const soundBtn = el('button', 'hud-btn', `Sound: ${isMuted() ? 'Off' : 'On'}`);
      soundBtn.type = 'button';
      soundBtn.addEventListener('click', () => {
        const nowMuted = toggleMuted();
        if (!nowMuted) {
          unlockAudio();
          playBell();
        }
        render();
      });

      const howBtn = el('button', 'hud-btn', 'How to Play');
      howBtn.type = 'button';
      howBtn.addEventListener('click', () => {
        modal = 'howto';
        render();
      });

      const restartBtn = el('button', 'hud-btn', confirmRestart ? 'Confirm Restart (Lose Progress)' : 'Restart Reign');
      restartBtn.type = 'button';
      restartBtn.addEventListener('click', () => {
        if (!confirmRestart) {
          confirmRestart = true;
          render();
        } else {
          restartGame();
        }
      });

      const libLink = el('a', 'hud-btn', 'Back to Library');
      libLink.href = './index.html';

      stack.append(resumeBtn, soundBtn, howBtn, restartBtn, libLink);
      box.append(stack);
    }

    backdrop.append(box);
    return backdrop;
  };

  const render = () => {
    const children = [renderTopbar(), renderStatsBar()];
    if (state.phase === 'card') children.push(renderCardStage());
    else if (state.phase === 'result') children.push(renderResult());
    else children.push(renderEnding());

    const m = renderModal();
    if (m) children.push(m);
    root.replaceChildren(...children);
  };

  const isInteractiveTarget = (target) =>
    target instanceof Element &&
    Boolean(
      target.closest(
        'button, a[href], input, select, textarea, summary, [role="button"], [role="link"], [contenteditable="true"]'
      )
    );

  window.addEventListener('keydown', (e) => {
    if (modal) {
      if (e.key === 'Escape') {
        modal = null;
        render();
      }
      return;
    }
    unlockAudio();
    if (state.phase === 'card') {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        playSwipe();
        commitChoice('left');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        playSwipe();
        commitChoice('right');
      }
    } else if (state.phase === 'result') {
      if ((e.key === 'Enter' || e.key === ' ') && !isInteractiveTarget(e.target)) {
        e.preventDefault();
        advanceFromResult();
      }
    }
  });

  render();
}

const appRoot = document.querySelector('#app');
if (appRoot && document.body.dataset.game === 'doge') {
  mountDoge(appRoot);
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }, { once: true });
}
