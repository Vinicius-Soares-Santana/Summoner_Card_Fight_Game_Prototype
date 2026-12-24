import NPC from '../../../NPC';
import './FidelisBook.css';
import portrait from '../../../../Images/Stage2/Objects/FidelisBook.webp';

const FidelisBookChar = {
  id: 'FidelisBook',
  name: 'Fidelis Sacred Book',
  portrait,

  dialogue: [
        "The duti of the faithfull",
      "As with stasis, the faithfull should provide their energy to the great ones",
      'And receive the blessings of abundance and protection.',
      {
        text: 'Serving the ones who received the supreme power is the right and duty of the servants.',
        status: 'idle',
        nextBranch: 'standard',
      },
    ],
};

export default function FidelisBook() {
  return <NPC character={FidelisBookChar} />;
}