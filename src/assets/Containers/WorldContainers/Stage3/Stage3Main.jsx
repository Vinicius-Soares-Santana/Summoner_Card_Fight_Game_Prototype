import react, { useEffect, useState  } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CardsList } from '../../../CardsList';
import ArenaButton from '../../ArenaButton';
import NextSceneButton from '../../../Containers/NextSceneButton';
import { playerWorldActions } from '../../../../store/WorldSlices/PlayerWorldSlice';
import { worldStateActions } from '../../../../store/WorldSlices/WorldStateSlice';
import { upgradeShop } from '../../../../World/worldActions';
import { startCampaignBattle } from '../../../../Battle/battleActions';

import RandomEncounterManager from '../../RandomEncounterManager';
import DialogManager from '../../DialogManager';
import ScenePiece from '../ScenePiece';
import './Stage3Main.css';




function Stage3Main(props){
  const currentWorldStage = useSelector((state) => state.worldState.currentWorldStage);
  const currentWorldLevel = useSelector((state) => state.worldState.worldCurrentLevel);
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);
  const currentShopLevel = useSelector((state) => state.shop.ShopLevel);
  const battleStatus = useSelector((state) => state.battle.status);
  const dialogTitle = useSelector(
    (state) => state.playerWorld.dialogScreen.title
  );

  const [pendingGuard, setPendingGuard] = useState(null);
  

  const navigate = useNavigate();
  const dispatch = useDispatch();


  function onClickTest(event){
    dispatch(playerWorldActions.gainGold(100));
  }


  function startRoyalGuardBattle(enemyId = 'royalShieldGuard') {
    if (battleStatus !== 'idle') return;
  
    const result = dispatch(startCampaignBattle(enemyId));
  
    if (!result.ok) {
      dispatch(playerWorldActions.changeDialog({
        image: '',
        title: 'Battle unavailable',
        message: result.error,
        eventName: '',
        options: ['Ok'],
        proceedStep: false,
      }));
  
      return;
    }
  
    dispatch(playerWorldActions.changeDialog(null));
    navigate('/arena');
  }


  const allowPassage = playerCurrentAppearance == 'vizir';

  function handleClosedDoorRoyalHall(currentAppearance){
    switch(currentAppearance){
      case '':
        break;
      case 'normal':
        setPendingGuard('royalShieldGuard');
      
        dispatch(playerWorldActions.changeDialog({
          image: '',
          title: 'Guard',
          message: 'HEY, WHO ARE YOU? WHAT ARE YOU DOING HERE?',
          eventName: '',
          options: ['Ok'],
          proceedStep: false,
        }));
      
        break;
      case 'ceremonial':
          dispatch(playerWorldActions.changeDialog({
            image: '',
            title: 'Guard',
            message: 'Back off, only the Vizyr can procede until the beggining of the ritual.',
            eventName: '',
            options: ['Ok'],
            proceedStep: false,
          }));
          break;
    }
  }
  

 

  useEffect(() => {
    if(currentWorldStage != 'Stage3Start' && currentWorldLevel < 3){
      dispatch(worldStateActions.nextStage({StageName:'Stage3Start', StageNumber: 3}));
      if(currentShopLevel < 3){
        dispatch(upgradeShop(3));
        dispatch(playerWorldActions.changeDialog({
          image: '',
          title: 'Shop Updated',
          message: 'The shop was updated with new items.',
          eventName: '',
          options: ['Ok'],
          proceedStep: false,
        }));
      }
    }
  }, [dispatch]);

  useEffect(() => {
    if (!pendingGuard || dialogTitle) return;
  
    const enemyId = pendingGuard;
  
    setPendingGuard(null);
    startRoyalGuardBattle(enemyId);
  }, [pendingGuard, dialogTitle, startRoyalGuardBattle]);
  

  return  <div className='SceneGrid Stage3Main'>

            <ScenePiece at="A13" cols={1} rows={1}>
              <NextSceneButton destination='corridorleft1' buttonText='Corridor' />
            </ScenePiece>

            <ScenePiece at="A2" cols={1} rows={1}>
              <NextSceneButton destination='royalritualroom' buttonText='Royal Ritual Room' />
            </ScenePiece>

            <ScenePiece at="P10" cols={1} rows={1}>
              <NextSceneButton destination='warroom' buttonText='War Room' />
            </ScenePiece>

            <ScenePiece at="F5" cols={1} rows={1}>
              <button onClick={onClickTest}>Test</button>
            </ScenePiece>

            <ScenePiece at="I10" cols={2} rows={3} >
              <RandomEncounterManager listOfGuards={
                [
                  'royalCrossbowGuard',
                  'royalTitheGuard',
                  'royalShieldGuard',
                  'royalMirrorGuard',
                  'royalCryptGuard',
                  'royalVenomGuard',
                  'royalExecutioner',
                  'royalManaInquisitor',
                ]
              } />
            </ScenePiece>
            

            <ScenePiece at="G12" cols={1} rows={1}>
              <NextSceneButton destination='/game/stage2' buttonText='Main Hall' />
            </ScenePiece>

            {allowPassage ? (
              <ScenePiece at="G1" cols={1} rows={1}>
                <NextSceneButton destination='/game/stage3/royalhall' buttonText='Royal Hall' />
              </ScenePiece>
              ) : (
              <ScenePiece at="G1" cols={1} rows={1}>
                <button className="ClosedDoorRoyalHall" onClick={() => handleClosedDoorRoyalHall(playerCurrentAppearance)}>Closed Door Royal Hall</button>
              </ScenePiece>
              )}
            
          </div>
}

export default Stage3Main;
