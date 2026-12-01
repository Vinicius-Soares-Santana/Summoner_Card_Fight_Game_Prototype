import NPC from '../../../NPC';
import './SummonerMage.css';

const Summoner1 = {
  id: 'Summoner1',
  name: 'Summoner',

  dialogue: {
    standard: [
        "YOU! You're still alive?",
      "You came all this way...",
      'Did you come here after the Paladin\'s rune?',
      'Even if you take it, your people will be long gone before you come back',
      'But rest assure...',
      {
        text: 'Your death won\'t be in vain, shall it become an entertainment for our king!',
        fight: '...',
      },
    ],
    CONGRATULATIONS: [
      {
        text: 'Impossible, how have you obtained such power...',
        options: ["Your incompetence"],
        status: 'complete',
      },
    ],
  },

  battle: {
    enemyId: 'GuardCapitainRed',
    difficulty: 'hard',
  },

  quest: {
    id: 'GuardCaptainRedBattle',
    objective: 'Defeat the Captain of the Red Guard.',
    reward: 'Dragon',
    completedBranch: 'CONGRATULATIONS',
  },
};

export default function SummonerMage() {
  return <NPC character={Summoner1} />;
}