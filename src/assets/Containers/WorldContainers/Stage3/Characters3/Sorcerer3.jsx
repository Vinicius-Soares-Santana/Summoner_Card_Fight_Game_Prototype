import NPC from '../../../NPC';
import { useSelector } from 'react-redux';

const Sorcerer3Normal = {
  id: 'Sorcerer3Normal',
  name: 'Sorcerer',

  dialogue: {
    standard: [
      {
        text: '...',
        fight: '...',
      },
    ],
  },

  battle: {
    enemyId: 'royalCryptGuard',
    difficulty: 'hard',
    considerWon: false,
  },

};

const Sorcerer3Ceremonial = {
  id: 'Sorcerer3Ceremonial',
  name: 'Sorcerer',

  dialogue: {
    standard: [
        "The amount of runes we can carry is tied to how much life energy we have",
        "It is impossible to break that limit, but I believe is possible to work around it...",
    ],
  },
};

const Sorcerer3Vizir = {
  id: 'Sorcerer3Vizir',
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
