// Track the medal celebrations actually presented on this device.
const medalReceiptKey = 'earth-odometer.celebrated-medals.v2';
let celebratedMedals = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(medalReceiptKey) || '[]');
  if (Array.isArray(stored)) celebratedMedals = new Set(stored);
  if (celebratedMedals.delete('Ultramarathon')) {
    celebratedMedals.add('50K Endurance');
    localStorage.setItem(medalReceiptKey, JSON.stringify([...celebratedMedals]));
  }
  if (!celebratedMedals.size) {
    const legacy = Number(localStorage.getItem('earth-odometer.celebrated-medal.v1')) || 0;
    for (const goal of medalGoals) {
      if (goal.target <= legacy && medalMilesFor(goal) >= goal.target) celebratedMedals.add(goal.title);
    }
  }
} catch {}
function celebrateMedals(earned, preview = false) {
  const goal = earned.reduce((highest, item) => item.target > highest.target ? item : highest);
  const others = earned.filter(item => item !== goal);
  const label = preview ? goal.title + ' preview' : 'You earned ' + goal.title;
  const share = !preview || medalMilesFor(goal) >= goal.target
    ? contextShare('medal-' + medalGoals.indexOf(goal), 'Share medal') : '';
  open(label, '<div class="award-scene"><div class="award-stage">' + medalArt(goal) +
    '</div><div class="award-caption"><p>' + distanceText(goal.target) + ' of ' + medalScopeText(goal) + '</p>' +
    (others.length ? '<details><summary>Also earned · ' + others.length + ' more</summary><p>' +
      others.map(item => item.title).join(' · ') + '</p></details>' : '') + share + '</div></div>');
  const stage = dialog.querySelector('.award-stage');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 54; i++) {
      const piece = document.createElement('i');
      const right = i % 2 === 1;
      const spread = (i * 37 % 53) / 53;
      piece.setAttribute('aria-hidden','true');
      piece.style[right ? 'right' : 'left'] = '1%';
      piece.style.setProperty('--travel', (right ? -1 : 1) * (32 + spread * 120) + 'px');
      piece.style.setProperty('--peak', -(88 + (i * 31 % 115)) + 'px');
      piece.style.setProperty('--spin', (right ? -1 : 1) * (100 + i * 17) + 'deg');
      piece.style.animationDelay = (0.32 + (i % 5) * .025) + 's';
      piece.style.animationDuration = (1.25 + spread * .55) + 's';
      stage.append(piece);
    }
    setTimeout(() => {
      if (dialog.open && stage.isConnected && !document.hidden)
        window.webkit?.messageHandlers?.awardHaptic?.postMessage('catch');
    }, 350);
  }
}
function checkMedalAwards() {
  if (document.hidden || dialog.open || !recordedTotals()) return;
  if(pendingFinishes.length){showCompletion(pendingFinishes[0]);return;}
  const earned = medalGoals.filter(goal => !celebratedMedals.has(goal.title) && medalMilesFor(goal) >= goal.target);
  if (!earned.length) return;
  celebrateMedals(earned);
  earned.forEach(goal => celebratedMedals.add(goal.title));
  try { localStorage.setItem(medalReceiptKey, JSON.stringify([...celebratedMedals])); } catch {}
}
document.addEventListener('visibilitychange', checkMedalAwards);
dialog.addEventListener('close', () => requestAnimationFrame(checkMedalAwards));
