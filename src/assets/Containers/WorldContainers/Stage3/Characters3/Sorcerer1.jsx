import NPC from '../../../NPC';
import { useSelector } from 'react-redux';
import './Vizir.css';

const Sorcerer1Normal = {
  id: 'Sorcerer1',
  name: 'Sorcerer',

  dialogue: {
    standard: [
      {
        text: 'INTRUDER!!!',
        fight: '...',
      },
    ],
  },

  battle: {
    enemyId: 'royalCrossbowGuard',
    difficulty: 'hard',
    considerWon: false,
  },

};

const Sorcerer1Ceremonial = {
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
        text: 'If you think you won, what awaits you is worse than...',
        options: ["I know what awaits me"],
        status: 'complete',
      },
    ],
  },

  battle: {
    enemyId: 'VizyrBoss',
    difficulty: 'hard',
  },

  quest: {
    id: 'VizirEncounter',
    objective: 'Defeat the Vizyr',
    reward: 'Crawler',
    completedBranch: 'CONGRATULATIONS',
  },
};

export default function Sorcerer1() {
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);

  const dialogsObj = {'normal': Sorcerer1Normal, 'ceremonial': Sorcerer1Ceremonial,}


  return <NPC character={dialogsObj[playerCurrentAppearance] ?? Sorcerer1Normal} />;
}
