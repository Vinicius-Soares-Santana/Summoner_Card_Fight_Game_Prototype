import NPC from '../../../NPC';
import './RunesGuide.css';
import portrait from '../../../../Images/Stage2/Objects/RunesGuide.webp';

const RunesGuideChar = {
  id: 'RunesGuide',
  name: 'Runes Guide Book',
  portrait,

  dialogue: [
        "...Runes are simbols carved in special materials..",
      "..A rune can bring to life a creature or change the world around it depending on the material it is carved in and the energy imbued into it.",
      {
        text: '...Legends say that few creatures are capable of reversing the Entropy energy cycle, like the nominated "Holy Knight", giving one fresh life...',
        options: ["Half the reason we're here..."],
      },
      {
        text: '...Bearing too many embeded runes can be dangerous to it\'s owner, once they are connected to his own entropy...',
        status: 'idle',
        nextBranch: 'standard',
      },
    ],
};

export default function RunesGuide() {
  return <NPC character={RunesGuideChar} />;
}