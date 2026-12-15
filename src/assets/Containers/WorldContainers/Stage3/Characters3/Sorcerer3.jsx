import NPC from '../../../NPC';
import { useSelector } from 'react-redux';

const Sorcerer3Normal = {
  id: 'Sorcerer3Normal',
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

const Sorcerer3Ceremonial = {
  id: 'Sorcerer3Ceremonial',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "If you go to the deposit, can you bring me some more salt?",
        "I think we will need it here.",
    ],
  },
};

const Sorcerer3Vizir = {
  id: 'Sorcerer2Vizir',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "Sir, the preparations are on the way.",
    ],
  },
};

export default function Sorcerer3() {
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);

  const dialogsObj = {'normal': Sorcerer3Normal, 'ceremonial': Sorcerer3Ceremonial, 'vizir': Sorcerer3Vizir,}


  return <NPC character={dialogsObj[playerCurrentAppearance] ?? Sorcerer3Normal} />;
}
