import NPC from '../../../NPC';
import './Vizir.css';

const VizirChar = {
  id: 'Vizyr',
  name: 'Vizyr',

  dialogue: {
    standard: [
        "Interesting, I did feel a weird presence in the castle...",
      "but you from all people?",
      'Wasn\'t the shame in your village enough?',
      'Couldn\'t you just accept the mercy we gave you and move on?',
      'Well, that\'s a shame,',
      {
        text: 'I guess we will have to end this here.',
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
    id: 'VizirEncounter',
    objective: 'Defeat the Vizyr',
    reward: 'Dragon',
    completedBranch: 'CONGRATULATIONS',
  },
};

export default function Vizir() {
  return <NPC character={VizirChar} />;
}