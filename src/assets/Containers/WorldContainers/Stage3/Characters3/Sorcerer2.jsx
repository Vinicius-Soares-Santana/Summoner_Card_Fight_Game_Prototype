import NPC from '../../../NPC';
import { useSelector } from 'react-redux';

const Sorcerer2Normal = {
  id: 'Sorcerer2Normal',
  name: 'Sorcerer',

  dialogue: {
    standard: [
      {
        text: 'Who are you?!?!',
        fight: '...',
      },
    ],
  },

  battle: {
    enemyId: 'royalTitheGuard',
    difficulty: 'hard',
    considerWon: false,
  },

};

const Sorcerer2Ceremonial = {
  id: 'Sorcerer2Ceremonial',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "If you go to the deposit, can you bring me some more salt?",
        "I think we will need it here.",
    ],
  },
};

const Sorcerer2Vizir = {
  id: 'Sorcerer2Vizir',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "Sir, the preparations are on the way.",
    ],
  },
};

export default function Sorcerer2() {
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);

  const dialogsObj = {'normal': Sorcerer2Normal, 'ceremonial': Sorcerer2Ceremonial, 'vizir': Sorcerer2Vizir,}


  return <NPC character={dialogsObj[playerCurrentAppearance] ?? Sorcerer2Normal} />;
}
