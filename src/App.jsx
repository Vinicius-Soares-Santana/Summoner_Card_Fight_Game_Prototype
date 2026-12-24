import { useState } from 'react';
import {
  RouterProvider,
  createBrowserRouter,
  createHashRouter,
  createRoutesFromElements,
  Route,
} from 'react-router-dom';
import Root from './assets/Containers/Root';
import MainMenu from './assets/Containers/MainMenu';
import SaveLoadMenu from './assets/Containers/SaveLoadMenu';
import TutorialPortal from './IsolatedTutorial/TutorialPortal';
import Arena from './assets/Containers/Arena';
import Stage1Main from './assets/Containers/WorldContainers/Stage1/Stage1Main';
import TempleEntrance from './assets/Containers/WorldContainers/Stage1/TempleEntrancefrom';
import CastleFieldsLeft1 from './assets/Containers/WorldContainers/Stage1/CastleFieldsLeft1';
import CastleFieldsLeft2 from './assets/Containers/WorldContainers/Stage1/CastleFieldsLeft2';
import CastleFieldsRight1 from './assets/Containers/WorldContainers/Stage1/CastleFieldsRight1';
import TempleCorridor from './assets/Containers/WorldContainers/Stage1/TempleCorridor';
import Maze from './assets/Containers/WorldContainers/Stage1/Maze';
import Stage1 from './assets/Containers/WorldContainers/Stage1/Stage1';
import Stage2 from './assets/Containers/WorldContainers/Stage2/Stage2';
import Stage3 from './assets/Containers/WorldContainers/Stage3/Stage3';
import CorridorLeft1 from './assets/Containers/WorldContainers/Stage3/TempleSecondFloor/CorridorLeft1';
import CeremonialPreparingRoom from './assets/Containers/WorldContainers/Stage3/TempleSecondFloor/CeremonialPreparingRoom';
import Stage2Main from './assets/Containers/WorldContainers/Stage2/Stage2Main';
import ManaChargeChallenge from './assets/Containers/WorldContainers/Stage2/ManaChargeChallenge';
import ManaChargeChallengeRed from './assets/Containers/WorldContainers/Stage2/ManaChargeChallengeRed';
import ManaChargeChallengeGray from './assets/Containers/WorldContainers/Stage2/ManaChargeChallengeGray';
import ManaChargeChallengePurple from './assets/Containers/WorldContainers/Stage2/ManaChargeChallengePurple';
import BossGate from './assets/Containers/WorldContainers/Stage2/BossGate';
import { templeRoutes } from './assets/Containers/WorldContainers/Stage2/Temple/templeRoutes';
import Stage3Main from './assets/Containers/WorldContainers/Stage3/Stage3Main';
import RoyalRitualRoom from './assets/Containers/WorldContainers/Stage3/TempleSecondFloor/RoyalRitualRoom';
import VizierRoom from './assets/Containers/WorldContainers/Stage3/TempleSecondFloor/VizierRoom';
import WarRoom from './assets/Containers/WorldContainers/Stage3/TempleSecondFloor/WarRoom';
import RoyalHall from './assets/Containers/WorldContainers/Stage3/TempleSecondFloor/RoyalHall';
import WarRoomChallenge from './assets/Containers/WorldContainers/Stage3/TempleSecondFloor/WarRoomChallenge';
import SelectCreaturesScreen from './assets/Containers/SelectCreaturesScreen';
import Shop from './assets/Containers/Shop';
import PlayerUDI from './assets/Containers/PlayerUDI';
import './App.css';
import './assets/Containers/WorldContainers/SceneGrid.css';

const createRouter = import.meta.env.VITE_GITHUB_PAGES === 'true'
  ? createHashRouter
  : createBrowserRouter;

const router = createRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<MainMenu />} />
      <Route path="game" element={<PlayerUDI />}>

        <Route path="stage1" element={<Stage1 />} >
          <Route index element={<Stage1Main />} />
          <Route path="templeentrance" element={<TempleEntrance />} />
          <Route path="castlefieldsright1" element={<CastleFieldsRight1 />} />
          <Route path="castlefieldsleft1" element={<CastleFieldsLeft1 />} />
          <Route path="castlefieldsleft2" element={<CastleFieldsLeft2 />} />
          <Route path="templecorridor" element={<TempleCorridor />} />
          <Route path="maze" element={<Maze />} />
        </Route>

        <Route path="stage2" element={<Stage2 />} >
          <Route index element={<Stage2Main />} />
          {templeRoutes}
          <Route path="manachallenge" element={<ManaChargeChallenge />} />
          <Route path="manachallengered" element={<ManaChargeChallengeRed />} />
          <Route path="manachallengegray" element={<ManaChargeChallengeGray />} />
          <Route path="manachallengepurple" element={<ManaChargeChallengePurple />} />
          <Route path="bossgate" element={<BossGate />} />
        </Route>

        <Route path="stage3" element={<Stage3 />} >
          <Route index element={<Stage3Main />} />
          <Route path="corridorleft1" element={<CorridorLeft1 />}/>
          <Route path="ceremonialpreparingroom" element={<CeremonialPreparingRoom />}/>
          <Route path="royalritualroom" element={<RoyalRitualRoom />} />
          <Route path="vizierroom" element={<VizierRoom />} />
          <Route path="warroom" element={<WarRoom />} />
          <Route path="royalhall" element={<RoyalHall />} />
          <Route path="warroomchallenge" element={<WarRoomChallenge />} />
        </Route>

      </Route>
      <Route path="arena" element={<Arena />} />
      <Route path="tutorial/:scenarioId?" element={<TutorialPortal />} />
      <Route path="selectcreatures" element={<SelectCreaturesScreen />} />
      <Route path="shop" element={<Shop />} />
      <Route path="saves" element={<SaveLoadMenu />} />
    </Route>
  )
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
