import react from 'react';
import { useSelector } from 'react-redux';
import { getCreatureImage } from '../CreatureImages';
import { CardsList } from '../CardsList';
import defaultImage from '../Images/PythonLoading.png';
import './CreatureCard.css';

function CreatureCard(props) {
  const creature = useSelector((state) => state.creatureCard[props.Creature]);
  const idTest = Boolean(creature);

  const creatureData = (creature ? CardsList[props.Creature.split("-")[0]] : CardsList[props.Creature]) ?? {};

  if (props.Creature && idTest) {
    return (
      <div className="CreatureCard">
        <h4>{creature?.name}</h4>
        <img
            src={getCreatureImage(creature?.name, props.orientation) ?? defaultImage}
            alt={creature?.name ?? ''}
        />
        <div className="cardLife" title={`HP: ${Math.ceil(creature?.cardLife)}`} >
          <p>HP:</p>
          <meter  min={0} max={creatureData.cardLife} value={creature?.cardLife} aria-label="HP" />
        </div>
        <p className="cardDefense">{`Defense: ${creature?.cardDefense}`}</p>
        <p className="cardAttack">{`Attack: ${creature?.cardAttack}`}</p>
        <p className="manaCost">{`Mana Cost: ${creature?.manaCost}`}</p>
        <p className="Status">{`Card Status: ${creature?.status}`}</p>
      </div>
    );
  } else if (props.Creature && !idTest) {
    let creatureTemplate = CardsList[props.Creature] ?? {};

    return (
      <div className="CreatureCard Template">
        <h4>{creatureTemplate?.name}</h4>
        <img
            src={getCreatureImage(creatureTemplate?.name, props.orientation) ?? defaultImage}
            alt={creatureTemplate?.name ?? ''}
        />
        <p className="cardLife">{`Health: ${creatureTemplate?.cardLife}`}</p>
        <p className="cardDefense">{`Defense: ${creatureTemplate?.cardDefense}`}</p>
        <p className="cardAttack">{`Attack: ${creatureTemplate?.cardAttack}`}</p>
        <p className="manaCost">{`Mana Cost: ${creatureTemplate?.manaCost}`}</p>
        <p className="Status">{`Card Status: ${creatureTemplate?.status}`}</p>
      </div>
    );
  } else {
    return <div className="CreatureCard Empty"></div>;
  }
}

export default CreatureCard;
