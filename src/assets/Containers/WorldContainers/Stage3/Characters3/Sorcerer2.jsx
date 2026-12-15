import NPC from '../../../NPC';
import { useSelector } from 'react-redux';

const Sorcerer2Normal = {
  id: 'Sorcerer2Normal',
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

const Sorcerer2Ceremonial = {
  id: 'Sorcerer2Ceremonial',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "I don't know how much stronger our king will become after the ritual...",
        "but the last extraction got something different, the energy had something unusual in it, don't you think?",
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
