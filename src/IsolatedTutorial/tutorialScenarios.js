const basics = [
  { id: 'mana', title: 'Life fuels magic', text: 'During Preparation or End, trade HP for mana. Try charging 10 mana to afford your first summon.', target: '[data-guide="mana"]' },
  { id: 'summon', title: 'Summon a creature', text: 'Advance to Summon and choose an affordable creature. It goes into your hand.', target: '[data-guide="moves"]' },
  { id: 'place', title: 'Choose a slot', text: 'Place the creature in an empty slot on your side. Its position and range determine what it can reach.', target: '[data-guide="field"]' },
  { id: 'attack', title: 'Attack and end your turn', text: 'Choose a legal attack from the list, or advance the phase. A defeated creature costs its owner HP and gives the opponent mana. Once the opening turns are over, you can attack an opponent with an empty field directly.', target: '[data-guide="moves"]' },
];

const battle = {
  enemyId: 'Acolite1',
  difficulty: 'stupid',
  firstPlayer: 'player1',
  playerHealth: 100,
  enemyHealth: 60,
  playerTeam: { tier1: ['BabyDragon', 'Slime'], tier2: [], tier3: [] },
  enemyTeam: { tier1: ['Minion', 'BabyDragon'], tier2: [], tier3: [] },
};

export const tutorialScenarios = {
  playtest: {
    title: 'Combat practice',
    intro: 'Learn the basics, then play a full match against the AI.',
    opponent: 'Training acolyte',
    returnTo: '/',
    exitLabel: 'Back to menu',
    allowSkip: true,
    battle,
    steps: basics,
  },
  nightmare: {
    title: 'The bell beneath the temple',
    theme: 'nightmare',
    intro: 'You hear a bell in your sleep. The sound comes from beneath the floor.',
    opponent: 'The hooded figure',
    returnTo: '/game/stage1',
    exitLabel: 'Wake up',
    allowSkip: true,
    battle: { ...battle, enemyHealth: 50 },
    labels: { eyebrow: 'The nightmare', finish: 'Face the figure', skip: 'Skip to combat', pauseNote: '' },
    steps: [
      { id: 'bell', title: 'A bell in the dark', text: ['The floor is cold under your bare feet.', 'Across the stone table, a hooded figure waits with its hands folded.'] },
      { id: 'voice', speaker: 'The hooded figure', title: 'An invitation', text: '“You heard it too. Good. Now show me what you can summon before it rings again.”' },
      ...basics.map((step) => step.id === 'mana'
        ? { ...step, speaker: 'The hooded figure', title: 'An offering', text: '“You brought no offering? Then use your own life.” During Preparation or End, charge mana by spending HP. Start with 10.' }
        : step),
      { id: 'challenge', title: 'The second toll', text: 'The figure raises its head. Beneath the hood, you see the reflection of your own eyes.' },
    ],
    endings: {
      player1: 'The figure laughs with your voice. “Remember that, when you wake.”',
      player2: 'The floor gives way. You wake before you hit the ground.',
      draw: 'The bell cuts off mid-note. For a moment you can still feel the stone beneath your feet.',
    },
  },
};
