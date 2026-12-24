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
    text: 'The more Mana you gain, no matter the way you gain it, the stronger your Summon Relic Becomes, allowing you to summon creatures of higher tiers.',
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
    title: 'The Night It All Began',
    theme: 'nightmare',
    intro: 'Play Tutorial?',
    opponent: 'The hooded figure',
    returnTo: '/game/stage1',
    worldProgressOnExit: {
      StageName: 'beginning',
      StageNumber: 1,
    },
    exitLabel: 'Wake up',
    wakeAfterStep: 'dialogue-brother-wake',
    allowSkip: true,
    battle: battleNightmare,
    labels: { eyebrow: 'The beginning', finish: 'Start Combat', skip: 'Skip to combat', pauseNote: '' },
    steps: [
      { id: 'dialogue-Mana-first-intro', title: 'Your Goal', speaker: 'Hooded figure', text: ['Ok, last practice, give it your all!'] },
      { id: 'dialogue-Mana-first-explanation', title: 'Your Goal', speaker: 'Hooded figure', text: ['Remember, you have to remove all your enemy\'s energy (HP).'] },
      { id: 'dialogue-Mana-second-explanation', title: 'Your Goal', speaker: 'Hooded figure', text: ['To do that, you need to summon a creature to attack him or his creatures.'] },
      basics[0],
    ],
    checkpoints: [
      {
        id: 'first-summon-before',
        when: (state) => state.turn.sideTurn === 'player1' &&
                            state.turn.stage === 'Summon',
        steps: [
          basics[1],
        ],
      },
      {
        id: 'first-summon',
        when: (state) => state.hand.player1hand.length > 0,
        steps: [
          {
            id: 'dialogue-first-summon-line',
            speaker: 'Hooded figure',
            title: '',
            text: 'Good job, I\'m impressed. As your mentor and as your brother.',
            target: '',
            placement: 'top',
            nextLabel: 'Continue',
          },
          {
            id: 'dialogue-first-summon-line2',
            speaker: 'Hooded figure',
            title: '',
            text: 'Now you have to get ready, they are coming, place your creature.',
            arenaBackground: 'village',
            target: '',
            placement: 'top',
            nextLabel: 'Continue',
          },
          basics[3],
        ],
      },
      {
        id: 'first-placement',
        when: (state) => state.table.player1side.some(Boolean) > 0,
        steps: [
          {
            id: 'dialogue-first-placement-line',
            speaker: 'Brother',
            title: '',
            text: 'That\'s it, start the rebellion',
            target: '',
            placement: 'top',
            nextLabel: 'Continue',
          },
          basics[4],
        ],
      },
      {
        id: 'second-placement',
        when: (state) => state.table.player1side.filter(Boolean).length >= 2,
        steps: [
          {
            id: 'dialogue-first-placement-line',
            speaker: 'Brother',
            title: '',
            text: 'We need to fight, we can\'t just accept what they do.',
            target: '',
            placement: 'top',
            nextLabel: 'Continue',
          },
        ],
      },
      {
        id: 'first-end',
        when: (state) => state.turn.sideTurn === 'player1' &&
                              state.turn.stage === 'End',
        steps: [
          basics[5],
          basics[6],
        ],
      },
      {
        id: 'creature-multi-aim',
        when: (state) =>
                    state.table.player1side.some(
                      (id) => state.creatureCard[id]?.simultaneousAttackMax > 1
                    ) &&
                    state.table.player2side.filter(Boolean).length > 1,
        steps: [
          {
            id: 'Aim-Attack',
            title: 'Aim and Attack',
            text: 'Some creatures, like the Village Sorcerer, can Attack multiple creatures at once, aim in multiple creatures to attack all of them at the same time.',
            target: '#Table',
            placement: 'top',
          },
        ],
      },
      {
        id: 'creature-aim',
        when: (state) =>
                    state.table.player1side.some(
                      (id) => state.creatureCard[id]?.aim > 1
                    ) &&
                    state.table.player2side.filter(Boolean).length > 1,
        steps: [
          {
            id: 'Aim-explanation',
            title: 'Aim and Attack',
            text: 'Some creatures, like the Village Archer, can Aim more slots than just the one directly in front of them.',
            target: '#Table',
            placement: 'top',
          },
        ],
      },
      {
        id: 'first-death',
        when: (state) => state.cemetery.player1.length >= 1,
        steps: [
          {
            id: 'dialogue-first-lost-line',
            speaker: 'Brother',
            title: '',
            text: 'What is a sacrifice for a great cause. If it is not you dying, of course...',
            arenaBackground: 'destroyed-village',
            target: '',
            placement: 'top',
            nextLabel: 'Continue',
          },
          basics[2],
        ],
      },
      {
        id: 'brother-ready',
        when: (state) => state.player.player1.manaTier > 1,
        steps: [
          {
            id: 'dialogue-first-lost-line',
            speaker: 'Brother',
            title: '',
            text: 'You got strong enough to summon a second tier creature!',
            target: '.SummonRelic.player1hand',
            placement: 'top',
            nextLabel: 'Continue',
          },
          {
            id: 'dialogue-first-lost-line2',
            speaker: 'Brother',
            title: '',
            text: 'Place me, I can hold them off!',
            target: '.SummonRelic.player1hand',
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
            id: 'dialogue-brother-silence',
            title: 'The field goes still',
            speaker: 'Brother',
            text: 'Perfect, now run!',
            target: '',
            placement: 'bottom',
            nextLabel: 'Continue',
          },
          {
            id: 'dialogue-brother-voice',
            speaker: 'Brother',
            title: '',
            text: 'and leave us to pay for your mistakes...',
            nextLabel: 'Continue',
          },
          {
            id: 'dialogue-brother-wake',
            speaker: 'Brother',
            title: '',
            text: 'Isn\'t that what you always do?',
            nextLabel: 'Wake up',
          },
        ],
      },
    ],
    endings: {
      player1: 'That\'s not how I remember it',
      player2: 'The floor gives way. You wake before you hit the ground.',
      draw: 'The floor gives way. You wake before you hit the ground.',
    },
  },
};
