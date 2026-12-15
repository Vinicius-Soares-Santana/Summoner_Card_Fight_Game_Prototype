import NPC from '../../../NPC';
import { useSelector } from 'react-redux';

const PrincipalCheffNormal = {
  id: 'PrincipalCheffNormal',
  name: 'Principal Cheff',

  dialogue: {
    standard: [
      'AAAAH!!!',
      'AN INTRUDER!!!',
      'HE\'S GONNA KILL ME!!!',
      'I\'M GETTING OUT OF AIR AAAAH!!!',
      {
        text: 'HEEEELP!!!',
        fight: '...',
      },
    ],
  },

  battle: {
    enemyId: 'templeLanternKeeper',
    difficulty: 'hard',
    considerWon: false,
  },

};

const PrincipalCheffCeremonial = {
  id: 'PrincipalCheffCeremonial',
  name: 'Principal Cheff',

  dialogue: {
    standard: [
        "Sorry Sir, the staff is busy in their preparation for the cerimony....",
        "But I will make sure all the food will be ready for the celebration after.",
        "Bacause there\'s no tem like ours,",
        "We would never let our superiors down,",
        "I swear it will be the best meal ever made in this temple history.",
        {
          text: "and we will be...",
          options: ["Understood..."],
        },
        { text: "Sorry sir... I also found this rune, I believe it should be safer with you", turnIn: "Take rune" },
    ],
    received: [
      { text: "I will make sure all the food will be ready for the celebration.", status: 'complete' },
    ],
  },

  quest: {
    id: 'PrincipalCheffCeremonialQuest',
    objective: 'Talk to the cheff',
    ready: () => true,
    reward: 'Parasite',
    completedBranch: 'received',
  },

};

const PrincipalCheffVizir = {
  id: 'PrincipalCheffVizir',
  name: 'Principal Cheff',

  dialogue: {
    standard: [
        "Si...Si...Si...Si...Sir It's an honor to...to...to...to... be tonight's main cheff.",
    ],
  },
};

export default function PrincipalCheff() {
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);

  const dialogsObj = {'normal': PrincipalCheffNormal, 'ceremonial': PrincipalCheffCeremonial, 'vizir': PrincipalCheffVizir,}


  return <NPC character={dialogsObj[playerCurrentAppearance] ?? PrincipalCheffNormal} />;
}
