const activeScrollLocks = new Set();

/** Tracks overlapping modal scroll locks cleanly without stale prev-overflow races. */
export function setBodyScrollLock(owner, locked) {
  if (typeof document === 'undefined') return;
  if (locked) {
    activeScrollLocks.add(owner);
  } else {
    activeScrollLocks.delete(owner);
  }
  document.body.style.overflow = activeScrollLocks.size > 0 ? 'hidden' : '';
}
