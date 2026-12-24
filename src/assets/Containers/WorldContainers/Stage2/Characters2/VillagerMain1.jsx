import NPC from '../../../NPC';
import { useSelector } from 'react-redux';
import portrait from '../../../../Images/Stage2/Portraits/VillagerMain1.webp';

const VillagerMain1Normal = {
  id: 'VillagerMain1Normal',
  name: 'Villager',
  portrait,

  dialogue: {
    standard: [
        "They sent someone to collect blessings in our village again, but we are almost out of healthy people...",
        "Do you think the king would be able to provide some more supplies for us to recover?",
    ],
  },

};

const VillagerMain1Ceremonial = {
  id: 'VillagerMain1Ceremonial',
  name: 'Villager',
  portrait,

  dialogue: {
    standard: [
        "Sir, I've been waiting to see the Vizir for a long while, will I be able to see him soon?",
    ],
  },
};

const VillagerMain1Vizir = {
  id: 'VillagerMain1Vizir',
  name: 'Villager',
  portrait,

  dialogue: {
    standard: [
        "YOUR HIGHNESS, do you have a minute?",
        "Your highness?...",
    ],
  },
};

export default function VillagerMain1() {
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);

  const dialogsObj = {'normal': VillagerMain1Normal, 'ceremonial': VillagerMain1Ceremonial, 'vizir': VillagerMain1Vizir,}


  return <NPC character={dialogsObj[playerCurrentAppearance] ?? VillagerMain1Normal} />;
}
