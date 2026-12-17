import react, { useEffect } from 'react';
import { useSelector, useDispatch  } from 'react-redux';
import { TurnActions } from '../../store/TurnSlice';
import HandZone from './HandZone';
import './CardHand.css';

function CardHand(props) {
  const dispatch = useDispatch();
  const currentHand = useSelector((state) => state.hand[props.handToShow]);
  const currentStage = useSelector((state) => state.turn.stage);

  const handEmpty = currentHand.every((slot) => slot == null);

  const placingTurn = currentStage == 'Place';
  
  useEffect(() => {
    if(handEmpty && placingTurn){
      dispatch(TurnActions.NextStage());
    }
  }, [currentStage])
 

  return (
    <div className={`CardHand ${props.handToShow}`}>
      {currentHand?.map((card) => {
        return <HandZone Creature={card} handToShow={props.handToShow} key={card} />;
      })}
    </div>
  );
}

export default CardHand;
