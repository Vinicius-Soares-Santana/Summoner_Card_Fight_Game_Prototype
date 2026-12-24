import NPC from '../../../NPC';
import { useSelector } from 'react-redux';
import portrait from '../../../../Images/Stage2/Portraits/KeysBearer.webp';

const KeysBearerNormal = {
  id: 'KeysBearerNormal',
  name: 'Keys Bearer',
  portrait,

  dialogue: {
    standard: [
        "All shall seek enlightenment",
        "Even the ones lost",
        "Although not all information is of real interest, if you know what I mean.",
        "I\'ll not say a word about you, find what you seek in the chambers of truth.",
    ],
  },

};

const KeysBearerCeremonial = {
  id: 'KeysBearerCeremonial',
  name: 'Keys Bearer',
  portrait,

  dialogue: {
    standard: [
        "That\'s a clever choise of clothing.",
        "I presume you\'re close to your enlightenment.",
    ],
  },
};

const KeysBearerVizir = {
  id: 'KeysBearerVizir',
  name: 'Keys Bearer',
  portrait,

  dialogue: {
    standard: [
        "I would not cry for one who lost the true meaning of the cycle we live in, these vests fit better on you.",
        "I hope you don't regret the choise you make at the end.",
    ],
  },
};

export default function KeysBearer() {
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);

  const dialogsObj = {'normal': KeysBearerNormal, 'ceremonial': KeysBearerCeremonial, 'vizir': KeysBearerVizir,}


  return <NPC character={dialogsObj[playerCurrentAppearance] ?? KeysBearerNormal} />;
}
