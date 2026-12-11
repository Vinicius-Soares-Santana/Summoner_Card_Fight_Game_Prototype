import { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from 'react-redux';

const sides = ['player1side', 'player2side'];

export default function useTutorialHits() {
  const store = useStore();
  const sequence = useRef(0);
  const [hits, setHits] = useState({});

  useEffect(() => {
    let previous = store.getState();

    // Observe each dispatch so a lethal hit is recorded before the card is removed.
    return store.subscribe(() => {
      const before = previous;
      const after = store.getState();
      previous = after;
      if (before.battle.status !== 'playing' || before.battle.id !== after.battle.id ||
          before.creatureCard === after.creatureCard) return;

      const updates = {};
      for (const side of sides) {
        before.table[side].forEach((creature, position) => {
          if (!creature) return;
          const lifeBefore = before.creatureCard[creature]?.cardLife;
          const lifeAfter = after.creatureCard[creature]?.cardLife;
          const damage = lifeBefore - lifeAfter;
          if (!Number.isFinite(damage) || damage <= 0) return;

          updates[`${side}:${position}`] = {
            id: ++sequence.current,
            creatureId: creature,
            damage,
          };
        });
      }
      if (Object.keys(updates).length) setHits((current) => ({ ...current, ...updates }));
    });
  }, [store]);

  const clearHit = useCallback((slot, id) => {
    setHits((current) => {
      if (current[slot]?.id !== id) return current;
      const next = { ...current };
      delete next[slot];
      return next;
    });
  }, []);

  return { hits, clearHit };
}
