const basics = [
  {
    id: 'mana',
    title: 'HP and Mana',
    text: 'During Preparation or End, enter an amount in Charge Mana and press Charge. That amount will be taken from your Health Points and charged as Mana. Use Next Stage to continue.',
    target: '.SummonRelic.player1hand',
    placement: 'top',
  },
  {
    id: 'summon',
    title: 'Summon a creature',
    text: 'Summoning creatures requires Mana. When your phase is Summon, open Select Creature in the relic, pick an affordable creature and press Summon. It goes into your hand.',
    target: '.SummonRelic.player1hand',
    placement: 'top',
  },
  {
    id: 'Tier',
    title: 'Boost your Summon Relic\'s power',
    text: 'The more Mana you gain, the stronger your Summon Relic Becomes, allowing you to summon creatures of higher tiers.',
    target: '.SummonRelicGroup.player1hand > .TierProgress',
    placement: 'left',
  },
  {
    id: 'place',
    title: 'Choose a slot',
    text: 'Press Select Card on a creature in your hand, then Add Monster on one of the empty slots. Its position and range determine what it can reach.',
    target: '#Player1TableSide',
    placement: 'top',
  },
  {
    id: 'attack',
    title: 'Aim and attack',
    text: 'Press Select Attacker, then Aim on an enemy in range and Attack. A defeated creature costs its owner HP and gives the opponent mana. After the opening turns, an empty enemy field lets you attack directly.',
    target: '#Table',
    placement: 'top',
  },
  {
    id: 'end',
    title: 'Finish the turn',
    text: 'Use Next Stage to advance or skip a phase. On End, you can charge more mana before passing the turn to your opponent.',
    target: '.PlayerStatsUI.player1',
    placement: 'top',
  },
  {
    id: 'skipping',
    title: 'Skipping Phases',
    text: 'If no action is possible, the specific phase will be automatically skipped until you\'re able to make a move.',
    target: '.turnVisualizer',
    placement: 'top',
  },
];

const battle = {
  enemyId: 'Acolite1',
  difficulty: 'hard',
  firstPlayer: 'player1',
  playerHealth: 100,
  enemyHealth: 100,
  playerTeam: { tier1: ['BabyDragon', 'Slime', 'Goblin', 'Gnome'], tier2: ['Crawler'], tier3: [] },
  enemyTeam: { tier1: ['Minion', 'BabyDragon', 'Fluffy', 'Gnome'], tier2: ['Basilisk'], tier3: [] },
};

const battleNightmare = {
  enemyId: 'Acolite1',
  difficulty: 'hard',
  firstPlayer: 'player2',
  playerHealth: 150,
  enemyHealth: 10000,
  playerTeam: { tier1: ['VillageSoldier', 'VillageArcher', 'VillageSorcerer'], tier2: ['Brother'], tier3: [] },
  enemyTeam: { tier1: ['RedSoldier', 'RedArcher', 'RedSorcerer'], tier2: ['Basilisk'], tier3: [] },
  playerManaChargeLimit: 20,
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
    title: 'The night it all began',
    theme: 'nightmare',
    intro: 'Play Tutorial?',
    opponent: 'The hooded figure',
    returnTo: '/game/stage1',
    worldProgressOnExit: {
      StageName: 'beggining',
      StageNumber: 1,
    },
    exitLabel: 'Wake up',
    wakeAfterStep: 'brother-wake',
    allowSkip: true,
    battle: battleNightmare,
    labels: { eyebrow: 'The nightmare', finish: 'Face the figure', skip: 'Skip to combat', pauseNote: '' },
    steps: [
      { id: 'dialog-Mana-first-intro', title: 'Your Goal', text: ['Ok, last practice, give it your all!'] },
      { id: 'dialog-Mana-first-explanation', title: 'Your Goal', text: ['Remember, you have to remove all yor enemy\'s energy (HP).'] },
      { id: 'dialog-Mana-second-explanation', title: 'Your Goal', text: ['To do that, you need to summon a creature to attack him or his creatures.'] },
      { id: 'dialog-Mana-third-explanation', title: 'Your Goal', text: ['To bring creatures to life, you have to select a rune and use your own energy (HP) to to gain mana and bring the creature to life'] },
      { id: 'dialog-Mana-forth-explanation', title: 'Your Goal', text: ['To bring creatures to life, you have to select a rune and use your own energy (HP) to to gain mana and bring the creature to life'] },
      { id: 'voice', speaker: 'The hooded figure', title: 'An invitation', text: '“You heard it too. Good. Now show me what you can summon before it rings again.”' },
      ...basics.map((step) => step.id === 'mana'
        ? { ...step, speaker: 'The hooded figure', title: 'An offering', text: '“You brought no offering? Then use your own life.” During Preparation or End, charge mana by spending HP. Start with 10.' }
        : step),
    ],
    checkpoints: [
      {
        id: 'first-summon',
        when: (state) => state.hand.player1hand.length > 0,
        steps: [
          {
            id: 'first-summon-line',
            speaker: 'The hooded figure',
            title: 'It heard you',
            text: '“Now give it a place at the table.” Select the creature in your hand, then choose an empty slot.',
            target: '#Player1TableSide',
            placement: 'top',
            nextLabel: 'Continue',
          },
        ],
      },
      {
        id: 'brother-placed',
        when: (state) =>
          state.table.player1side.some(
            (id) => state.creatureCard[id]?.name === 'Brother'
          ),
      
        steps: [
          {
            id: 'brother-silence',
            title: 'The field goes still',
            text: 'The noise of the fight falls away. Your brother turns to you.',
            target: '#Player2TableSide',
            placement: 'bottom',
            nextLabel: 'Continue',
          },
          {
            id: 'brother-voice',
            speaker: 'Brother',
            title: 'A familiar voice',
            text: '“Breathe. You always hold your breath when you’re scared.”',
            nextLabel: 'Continue',
          },
          {
            id: 'brother-wake',
            title: 'The last toll',
            text: 'You draw a breath to answer. The bell rings before you can speak.',
            nextLabel: 'Wake up',
          },
        ],
      },
    ],
    endings: {
      player1: 'The figure laughs with your voice. “Remember that, when you wake.”',
      player2: 'The floor gives way. You wake before you hit the ground.',
      draw: 'The bell cuts off mid-note. For a moment you can still feel the stone beneath your feet.',
    },
  },
};
