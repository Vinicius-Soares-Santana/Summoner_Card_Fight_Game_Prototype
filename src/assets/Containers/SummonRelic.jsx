import react from 'react';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { handActions } from '../../store/HandSlice';
import { creatureCardActions } from '../../store/CreatureCardSlice';
import { TurnActions } from '../../store/TurnSlice';
import { playerActions } from '../../store/PlayerSlice';
import { CardsList } from '../CardsList';
import { EffectsList } from '../EffectsList';
import { canHumanControl, getManaChargeRemaining } from '../../Battle/battleRules';
import { playAction } from '../../Battle/battleActions';
import { getRuneImage } from '../RuneImages';
import CreatureCard from '../Presentational/CreatureCard';
import TierProgress from './TierProgress';
import './SummonRelic.css';

function getCardEffectDescription(card, allCards = CardsList, allEffects = EffectsList){
  if(card === null) return {}; 
  const creatureData = allCards[card];
  let effectDataStart;
  let effectDataEnd;
  creatureData ? effectDataStart = allEffects[creatureData.cardEffectStart.effect] : effectDataStart = '';
  creatureData ? effectDataEnd = allEffects[creatureData.cardEffectEnd.effect] : effectDataStart = '';
  let effectStartDesc;
  let effectEndDesc;
  effectDataStart != '' ? effectStartDesc = effectDataStart?.description : effectStartDesc = '';
  effectDataEnd != '' ? effectEndDesc = effectDataEnd?.description : effectEndDesc = '';
  return {effectStartDesc, effectEndDesc};
}

function SummonRelic(props) {
  const dispatch = useDispatch();
  const [showCreaturesSummon, setShowCreaturesSummon] = useState(false);
  const [creatureName, setCreatureName] = useState('');
  const [manaAmount, setManaAmount] = useState(0);
  const [showCreaturePreview, setShowCreaturePreview] = useState(false);
  const [creatureToPreview, setCreatureToPreview] = useState(null);
  const health = useSelector((state) => state.player[props.playerId].health);
  const mana = useSelector((state) => state.player[props.playerId].mana);
  const playerTier = useSelector((state) => state.player[props.playerId].manaTier);
  const manaEnergyTotal = useSelector(
    (state) => state.player[props.playerId].manaEnergyTotal
  );
  const Turn = useSelector((state) => state.turn);
  const canControl = useSelector((state) => canHumanControl(state, props.playerId));

  const runeImage = getRuneImage(creatureName);

  const currentSelection = useSelector(
    (state) => state.battle.participants[props.playerId]?.team
  );

  const remainingCharge = useSelector((state) =>
    getManaChargeRemaining(state, props.playerId)
  );
  const hasChargeLimit = Number.isFinite(remainingCharge);

  function chargeMana(event) {
    event.preventDefault();
    dispatch(playAction(props.playerId, { type: 'CHARGE', amount: Number(manaAmount) }));

    setManaAmount(0);
    
  }

  function handleSubmit(event) {
    event.preventDefault();
    dispatch(playAction(props.playerId, { type: 'SUMMON', name: creatureName}));

    setCreatureName('');
  }



  const showSummonMenu = Turn.stage === 'Summon';

  const showChargeManaMenu = Turn.stage === 'End' || Turn.stage === 'initialState'


  const relic = canControl ? (
      <div className={`SummonRelic ${props.handToShow} ${creatureName} ${Turn}`}>
        {
          showCreaturePreview && 
            <div  className="CreaturePreview" >

              <CreatureCard Creature={creatureToPreview} />

              <h6>Placement Effect</h6>
              <p>{getCardEffectDescription(creatureToPreview)?.effectStartDesc}</p>

              <h6>Death Effect</h6>
              <p>{getCardEffectDescription(creatureToPreview)?.effectEndDesc}</p>

            </div>
        }
        <h2>{`${props.handToShow}`}</h2>

        {!showCreaturesSummon && runeImage && (
              <img className="SummonRune" src={runeImage} alt="" />
          )}
          
        {showSummonMenu && (<form className="summonForm" onSubmit={handleSubmit}>
          <p>Summon Creature</p>

          {!showCreaturesSummon && 
              <button type="button" 
              className="SelectCreatureMenuShow" 
              aria-expanded={showCreaturesSummon} 
              onClick={() => setShowCreaturesSummon(true)}
              >
                {creatureName != '' ? creatureName : 'Select Creature'}
              </button>
          }
          {showCreaturesSummon && 
            <div className={`SelectedTeamSummon ${creatureName}`} >
              {Object.keys(currentSelection ?? {}).map(
                (tier) => <div className={`selectedSummon ${tier}`} key={tier} >
                  {currentSelection[tier].map(
                    (creatureNameMap) => 
                      {if( CardsList[creatureNameMap]?.tier <= playerTier){
                        return <button type="button" 
                                        disabled={CardsList[creatureNameMap]?.manaCost > mana} 
                                        aria-pressed={creatureName === creatureNameMap}  
                                        className='creatureSelectedSummonButton' key={creatureNameMap} 
                                        onClick={() => {
                                          setCreatureName(creatureNameMap)
                                          setShowCreaturesSummon(false)
                                          setShowCreaturePreview(false)
                                          setCreatureToPreview(null)
                                        }} 
                                        onMouseEnter={()=>{
                                          setCreatureToPreview(creatureNameMap)
                                          setShowCreaturePreview(true)
                                        }}
                                        onMouseLeave={()=>{
                                          setShowCreaturePreview(false)
                                          setCreatureToPreview(null)
                                        }}
                                      >
                                  {creatureNameMap}
                                </button>
                      }})}
                      </div>)}
              <button type="button" className="SelectCreatureMenuBack" onClick={() => setShowCreaturesSummon(false)}>Back</button>
            </div>
            }
          
          <button type="submit" disabled={!canControl || !creatureName}>Summon</button>
        </form>)}
  
        {showChargeManaMenu && (<form className="chargeManaForm" onSubmit={chargeMana}>
          <label htmlFor={`chargeManaAmount${props.playerId}`}>Charge Mana{hasChargeLimit && (` : ${remainingCharge} left`)}</label>
          <input
            id={`chargeManaAmount${props.playerId}`}
            type="number"
            value={manaAmount}
            onChange={(e) => setManaAmount(Number(e.target.value))}
            max={hasChargeLimit ? remainingCharge : undefined}
          />
          <button type="submit" disabled={!canControl || remainingCharge === 0} >Charge</button>
        </form>)}

      </div>
    ) : (
      <div className={`SummonRelic ${props.handToShow}`}>
        <h2>{`${props.handToShow}`}</h2>
        <form className="summonForm" onSubmit={handleSubmit}>
          <label htmlFor={`nameField${props.playerId}`}>Summon Creature</label>
          <input
            id={`nameField${props.playerId}`}
            type="text"
            value={creatureName}
            onChange={(e) => setCreatureName(e.target.value)}
          />
          <button type="submit" disabled={!canControl}>Summon</button>
        </form>
  
        <form className="chargeManaForm" onSubmit={chargeMana}>
          <label htmlFor={`chargeManaAmount${props.playerId}`}>Charge Mana</label>
          <input
            id={`chargeManaAmount${props.playerId}`}
            type="number"
            value={manaAmount}
            onChange={(e) => setManaAmount(Number(e.target.value))}
          />
          <button type="submit" disabled={!canControl}>Charge</button>
        </form>

      </div>
    );



    return (
      <div className={`SummonRelicGroup ${props.handToShow}`} data-stage={Turn.stage}>
        {relic}
        <TierProgress tier={playerTier} totalMana={manaEnergyTotal} />
      </div>
    );
  

}

export default SummonRelic;
