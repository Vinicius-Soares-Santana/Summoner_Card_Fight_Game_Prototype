import react, { useEffect } from 'react';
import { useSelector, useDispatch, useStore } from 'react-redux';
import { advanceStage } from '../../Battle/battleActions';
import { TurnActions } from '../../store/TurnSlice';
import HandZone from './HandZone';
import './CardHand.css';

function CardHand(props) {
  const dispatch = useDispatch();
  const currentHand = useSelector((state) => state.hand[props.handToShow]);
  const currentStage = useSelector((state) => state.turn.stage);
  const currentSideTurn = useSelector((state) => state.turn.sideTurn);
  const { getState } = useStore();

  const handEmpty = currentHand.every((slot) => slot == null);

  const placingTurn = currentStage == 'Place';

  const isThisSideTurn = props.handToShow.includes(currentSideTurn);
  
  useEffect(() => {
    if(handEmpty && placingTurn && isThisSideTurn){
      dispatch(advanceStage(dispatch, getState));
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
