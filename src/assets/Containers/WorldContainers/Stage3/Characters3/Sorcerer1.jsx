import NPC from '../../../NPC';
import { useSelector } from 'react-redux';
import './Vizir.css';

const Sorcerer1Normal = {
  id: 'Sorcerer1Normal',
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
  id: 'Sorcerer1Ceremonial',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "I don't know how much stronger our king will become after the ritual...",
        "but the last extraction got something different, the energy had something unusual in it, don't you think?",
    ],
  },
};

const Sorcerer1Vizir = {
  id: 'Sorcerer1Vizir',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "Sir, the preparations are on the way.",
    ],
  },
};

export default function Sorcerer1() {
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);

  const dialogsObj = {'normal': Sorcerer1Normal, 'ceremonial': Sorcerer1Ceremonial, 'vizir': Sorcerer1Vizir,}


  return <NPC character={dialogsObj[playerCurrentAppearance] ?? Sorcerer1Normal} />;
}
