import react from 'react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { playerWorldActions } from '../../store/WorldSlices/PlayerWorldSlice';
import { CardsList } from '../CardsList';
import { EffectsList } from '../EffectsList';
import { ItemsList } from '../ItemsList';
import { useItem } from '../../World/worldActions';
import { getCreatureImage } from '../CreatureImages';
import './SelectCreaturesScreen.css';

const tierLabels = { tier1: 'Tier I', tier2: 'Tier II', tier3: 'Tier III', other: 'Other creatures' };

function SelectCreaturesScreen(props){
  const [creatureInDisplay, setCreatureInDisplay] = useState('');
  const creatureToDisplayData = CardsList[creatureInDisplay];
  const creatureImage = getCreatureImage(creatureInDisplay);

  const teamTierLimits = {
    tier1: 4,
    tier2: 3,
    tier3: 2,
  };

  const currentSelection = useSelector((state) => state.playerWorld.selectedCreatures);
  const availableCreatures = useSelector((state) => state.playerWorld.availableCreatures);
  const previousScene = useSelector((state) => state.worldState.worldPreviousScenarioPath);
  const currentAppearance = useSelector(
    (state) => state.playerWorld.Appearance
  );
  
  const availableAppearances = useSelector(
    (state) => state.playerWorld.availableAppearances
  );
  
  const appearanceLabels = {
    normal: 'Normal',
    ceremonial: 'Ceremonial robe',
    vizir: "Vizier's robe",
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const fullTiers = Object.keys(teamTierLimits).filter(
    (tier) => currentSelection[tier].length >= teamTierLimits[tier]
  );
  const creatureGroups = { tier1: [], tier2: [], tier3: [], other: [] };

  for (const creatureName of new Set(availableCreatures)) {
    const tier = `tier${CardsList[creatureName]?.tier}`;
    const group = creatureGroups[tier] ?? creatureGroups.other;
    group.push(creatureName);
  }


  function SkillsDisplayer(creatureEffectData){
    if(creatureEffectData!= undefined && creatureEffectData != null){
      if(creatureEffectData.effect != 'NoEffect' && creatureEffectData.effectString != ''){
        return <p className='EffectDescription'>{EffectsList[creatureEffectData.effect]?.description}</p>;
      }
    }
  }


  function AddRemoveButtonCreator() {
    const creatureTier = `tier${creatureToDisplayData?.tier}`;
    const selectedInTier = currentSelection[creatureTier];
    if (!selectedInTier) return null;

    const payload = { creatureTier, creatureName: creatureInDisplay };

    if (selectedInTier.includes(creatureInDisplay)) {
      return (
        <button
          type="button"
          className="removeFromSelection"
          onClick={() => dispatch(playerWorldActions.removeSelectedCreature(payload))}
        >
          Remove Creature From Team
        </button>
      );
    }

    const tierFull = fullTiers.includes(creatureTier);

    return (
      <button
        type="button"
        className="addToSelection"
        disabled={tierFull}
        onClick={() => dispatch(playerWorldActions.addSelectedCreature(payload))}
      >
        {tierFull ? 'Tier is full' : 'Add Creature To Team'}
      </button>
    );
  }


  const ownedItems = useSelector((state) => state.playerWorld.Items);
  const itemCounts = {};

  for (const itemId of ownedItems) {
      itemCounts[itemId] = (itemCounts[itemId] ?? 0) + 1;
  }

  const inventoryIds = Object.keys(itemCounts);



  
  return  (<div className='SelectCreatureScreen' >

            <div className="SelectedTeam">
              {Object.entries(teamTierLimits).map(([tier, limit]) => (
                <div className={`selected ${tier}`} key={tier}>
                  <h3 className="TeamTierHeading">
                    {tierLabels[tier]} · {currentSelection[tier].length}/{limit}
                  </h3>
                  {currentSelection[tier].length === 0 && (
                    <p className="EmptyTeamTier">No creatures selected</p>
                  )}
                  {currentSelection[tier].map((creatureName) => (
                    <button
                      type="button"
                      aria-pressed={creatureInDisplay === creatureName}
                      className="creatureSelectedButton"
                      key={creatureName}
                      onClick={() => setCreatureInDisplay(creatureName)}
                    >
                      {creatureName}
                    </button>
                  ))}
                </div>
              ))}
            </div>

            <section className="BrowseSection">
              <div className="CreatureCollection">
                <h3>Available creatures</h3>

                {availableCreatures.length === 0 && (
                  <p className="EmptyCreatureCollection">No creatures available yet.</p>
                )}

                {Object.entries(creatureGroups).map(([tier, creatures]) => {
                  if (creatures.length === 0) return null;

                  const tierFull = fullTiers.includes(tier);
                  const selectedInTier = currentSelection[tier] ?? [];

                  return (
                    <section className={`CreatureTier ${tier}`} key={tier}>
                      <h4 className="CreatureTierHeading">
                        {tierLabels[tier]}
                        {tierFull && <span>Team slots full</span>}
                      </h4>
                      <div className="CreatureGrid">
                        {creatures.map((creatureName) => (
                          <button
                            type="button"
                            aria-pressed={creatureInDisplay === creatureName}
                            className="creatureGridButton"
                            disabled={tierFull && !selectedInTier.includes(creatureName)}
                            key={creatureName}
                            onClick={() => setCreatureInDisplay(creatureName)}
                          >
                            {creatureName}
                          </button>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>


              <div className='CreatureDetailsDisplay' >
                <h3 className='Title'>{creatureToDisplayData?.name}</h3>
                {creatureImage && (
                    <img
                        className="CreaturePreviewImage"
                        src={creatureImage}
                        alt={creatureInDisplay}
                    />
                )}
                <p className='groupes' >Groupes: {creatureToDisplayData?.group?.join(', ')|| 'None'}</p>
                <p className='ManaCost' >Mana Cost: {creatureToDisplayData?.manaCost}</p>
                <p className='Tier' >Tier: {creatureToDisplayData?.tier}</p>
                <p className='HP' >HP: {creatureToDisplayData?.cardLife}</p>
                <p className='Defense' >Defense: {creatureToDisplayData?.cardDefense}</p>
                <p className='Attack' >Attack: {creatureToDisplayData?.cardAttack}</p>
                <p className='Range' >Range: {creatureToDisplayData?.aim}</p>
                <p className='Max' >Max of Attacks/Turn: {creatureToDisplayData?.simultaneousAttackMax}</p>
                <h5 className='SkillsTitle' >Skills</h5>
                <h6>Placement Skill</h6>
                {SkillsDisplayer(creatureToDisplayData?.cardEffectStart)??'None'}
                <h6>Death Skill</h6>
                {SkillsDisplayer(creatureToDisplayData?.cardEffectEnd)??'None'}
                {AddRemoveButtonCreator()}
              </div>

            </section>

            <section className="CreatureInventory">
                <h3>Inventory</h3>

                {inventoryIds.length === 0 ? (
                    <p className="InventoryEmpty">Your bag is empty.</p>
                ) : (
                    <ul className="InventoryList">
                        {inventoryIds.map((itemId) => {
                            const item = ItemsList[itemId];
                            const effect = EffectsList[item?.effect];
                            const canUse =
                                item?.effect !== 'NoEffect' &&
                                typeof effect?.effect === 'function';

                            return (
                                <li className="InventoryRow" key={itemId}>
                                    <div>
                                        <strong>{item?.name ?? itemId}</strong>
                                        <span className="InventoryQuantity">
                                            ×{itemCounts[itemId]}
                                        </span>

                                        {canUse && effect.description && (
                                            <p className="InventoryDescription">
                                                {effect.description}
                                            </p>
                                        )}
                                    </div>


                                    {canUse ? (
                                        <button
                                            type="button"
                                            className="InventoryUseButton"
                                            onClick={() => dispatch(useItem(itemId))}
                                        >
                                            Use
                                        </button>
                                    ) : (
                                        <span className="InventoryNote">
                                            No usable effect
                                        </span>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </section>

            {availableAppearances.length > 1 && (
              <section className="CreatureInventory">
                <h3>Appearance</h3>

                <div className="AppearanceOptions">
                  {availableAppearances.map((appearance) => (
                    <button
                      type="button"
                      key={appearance}
                      aria-pressed={currentAppearance === appearance}
                      onClick={() =>
                        dispatch(playerWorldActions.changeAppearence(appearance))
                      }
                    >
                      {appearanceLabels[appearance] ?? appearance}
                    </button>
                  ))}
                </div>
              </section>
            )}

            <button className="returnSelect" onClick={() => {navigate(previousScene)}}>Return</button>

          </div>);
}

export default SelectCreaturesScreen;