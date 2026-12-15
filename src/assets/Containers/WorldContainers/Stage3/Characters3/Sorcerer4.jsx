import NPC from '../../../NPC';
import { useSelector } from 'react-redux';

const Sorcerer4Normal = {
  id: 'Sorcerer4Normal',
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
    enemyId: 'royalVenomGuard',
    difficulty: 'hard',
    considerWon: false,
  },

};

const Sorcerer4Ceremonial = {
  id: 'Sorcerer4Ceremonial',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "Do you think we will invade another village?",
        "If the ritual fail this time, we might not be able to try again unless we bless another one.",
    ],
  },
};

const Sorcerer4Vizir = {
  id: 'Sorcerer4Vizir',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "Sir, I will be ready to join the others soon!",
    ],
  },
};

export default function Sorcerer4() {
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);

  const dialogsObj = {'normal': Sorcerer4Normal, 'ceremonial': Sorcerer4Ceremonial, 'vizir': Sorcerer4Vizir,}


  return <NPC character={dialogsObj[playerCurrentAppearance] ?? Sorcerer4Normal} />;
}
