import react, { useEffect, useState }  from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { worldStateActions } from '../../../../../store/WorldSlices/WorldStateSlice';
import NextSceneButton from '../../../NextSceneButton';
import './WarRoomChallenge.css';

function WarRoomChallenge(props){
    const dispatch = useDispatch();

    const [board, setBoard] =  useState({
                                        14: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        13: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        12: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        11: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        10: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        9: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        8: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        7: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        6: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        5: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        4: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        3: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        2: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        1: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],})

    const [previewBoard, setPreviewBoard] =  useState({
                                        14: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        13: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        12: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        11: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        10: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        9: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        8: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        7: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        6: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        5: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        4: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        3: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        2: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        1: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],})
    const [chosenOption, setChosenoption] = useState(null);
    const [playsMade, setPlaysMade] = useState([]);
    const [lockBigger, setLockBigger] = useState(false);
    const [lockBiggerIA, setLockBiggerIA] = useState(false);
    const [turn, setTurn] = useState('player');
    const [result, setResult] = useState(null);
    const sizeOptions = [2, 5, 9];

    const warPuzzleStatus = useSelector((state) => state.worldState.stage3WarPuzzle ?? {})

    
    

    function handleClickBoard(coordinates){
        const {playValid, validCoordinates} = validatePlay(coordinates, chosenOption, board);
        if(playValid){
            placePlay(validCoordinates, 'player', board);
            setPreviewBoard(board);
            if(chosenOption > 2) setLockBigger(true);
            if(chosenOption < 3) setLockBigger(false);
            setChosenoption(null);
            setTurn('enemy');
        }
    }

    function handleClickOption(Op){
        setChosenoption(Op);
    }








    function checkCordinate(cordinate){
        const maxCordY = Object.keys(board).length;
        const maxCordX = board[1].length - 1;
        if(cordinate.y > 0 && cordinate.y <= maxCordY && cordinate.x >= 0 && cordinate.x <= maxCordX){
            return true;
        } else {
            return false;
        }
    }

    function checkHouseScore(mainCoord ,newBoard){
        let PlayerHouseScore = 0;
        let EnemyHouseScore = 0;
        let houseEmptyScorePlayer = 0;
        let houseEmptyScoreEnemy = 0;

        if(checkCordinate(mainCoord)){

            let cordY = mainCoord.y;
            let cordX = mainCoord.x;
            let houseValue = newBoard[cordY][cordX]
                    let houseOwner = houseValue.split("-")[0]

                    let connectionsToCheck = [{x: cordX + 1, y:cordY}, {x: cordX -1, y:cordY}, 
                                                {x: cordX, y:cordY + 1}, {x: cordX, y:cordY - 1},]

                    for(let currentCoordNeghbor of connectionsToCheck){
                        if(checkCordinate(currentCoordNeghbor)){
                            let coordNeighborValue = newBoard[currentCoordNeghbor.y][currentCoordNeghbor.x]
                            let coordNeighborOwner = coordNeighborValue.split("-")[0]
                            if(coordNeighborOwner == houseOwner && coordNeighborValue != houseValue){
                                if(houseOwner == 'player') {PlayerHouseScore += 1};
                                if(houseOwner == 'enemy') {EnemyHouseScore += 1};
                            } else if(coordNeighborOwner == 'empty'){
                                if(houseOwner == 'player') {houseEmptyScorePlayer += 1};
                                if(houseOwner == 'enemy') {houseEmptyScoreEnemy += 1};
                            }
                        }
                    }
            
        }

        return {PlayerHouseScore, EnemyHouseScore, houseEmptyScorePlayer, houseEmptyScoreEnemy}
    }

    function checkTotalScore(newBoard){
        let PlayerScore = 0;
        let EnemyScore = 0;
        let emptyScorePlayer = 0;
        let emptyScoreEnemy = 0;

        const maxCordY = Object.keys(newBoard).length;
        const maxCordX = newBoard[1].length - 1;
        
        for(let cordY = 1; cordY <= maxCordY; cordY++){
            for(let cordX = 0; cordX <= maxCordX; cordX++){

                let {PlayerHouseScore, EnemyHouseScore, houseEmptyScorePlayer, houseEmptyScoreEnemy} = checkHouseScore({y: cordY, x: cordX}, newBoard)

                PlayerScore += PlayerHouseScore;
                EnemyScore += EnemyHouseScore;
                emptyScorePlayer += houseEmptyScorePlayer;
                emptyScoreEnemy += houseEmptyScoreEnemy;

            }
        }

        

        return {PlayerScore, EnemyScore, emptyScorePlayer, emptyScoreEnemy}

    }


    function checkEndGame(result, board){
        let SetResult = true;

        const maxCordY = Object.keys(board).length;
        const maxCordX = board[1].length - 1;

        let players = ['player', 'enemy']
        let outOfPlays = []
        let noPlaysLeft;
        
        for (let currentPlayer of players){
            noPlaysLeft = true
            for(let opt of sizeOptions){
                if(currentPlayer == 'enemy' && lockBiggerIA && opt > 2) continue
                if(currentPlayer == 'player' && lockBigger && opt > 2) continue
                for(let cordY = 1; cordY <= maxCordY; cordY++){
                    for(let cordX = 0; cordX <= maxCordX; cordX++){

                        const {playValid, validCoordinates} = validatePlay({cdX: cordX, cdY: cordY}, opt, board, currentPlayer);
                        if(playValid) {
                            SetResult = false;
                            noPlaysLeft = false;
                        }
                    }
                }
            }
            if(noPlaysLeft) outOfPlays.push(currentPlayer)
        }

        if(outOfPlays.length > 0) SetResult = true;


        if(result == null && SetResult){
            let {PlayerScore, EnemyScore, emptyScorePlayer, emptyScoreEnemy} = checkTotalScore(board)

            if(PlayerScore >= EnemyScore){EnemyScore += emptyScoreEnemy} else {PlayerScore+=emptyScorePlayer}

            if(PlayerScore > EnemyScore) setResult('player');
            if(PlayerScore < EnemyScore) setResult('enemy');
            if(PlayerScore == EnemyScore) setResult('enemy');
        }
        
        
    }

    function validatePlay(Coordinates, numberChosen, currentBoard, turnOwner = turn, plays = playsMade){
        const {cdX, cdY} = Coordinates;
        let coordinatesToVerify;
        switch(numberChosen){
            case 2:
                coordinatesToVerify = [{x: cdX, y:cdY}, {x: cdX + 1, y:cdY}];
                break;
            case 5:
                coordinatesToVerify = [{x: cdX, y:cdY}, {x: cdX + 1, y:cdY}, {x: cdX -1, y:cdY}, 
                                        {x: cdX, y:cdY + 1}, {x: cdX, y:cdY - 1},];
                break;
            case 9:
                coordinatesToVerify = [{x: cdX, y:cdY}, {x: cdX + 1, y:cdY +1}, 
                                        {x: cdX + 1, y:cdY - 1}, {x: cdX - 1, y:cdY + 1}, 
                                        {x: cdX - 1, y:cdY - 1},];
                break;
        } 

        let playValid = true;
        let validCoordinates = [];

        let connection = false;
        let connectionsCoordinates = (cdX, cdY) => {return [{x: cdX + 1, y:cdY}, {x: cdX -1, y:cdY}, 
                                                            {x: cdX, y:cdY + 1}, {x: cdX, y:cdY - 1},];}

        for (let firstCord of coordinatesToVerify){
            let boardSizeY = Object.keys(currentBoard).length
            let boardSizeX = currentBoard[Math.max(...Object.keys(currentBoard).map((num) => Number(num)))].length
            const currentC = firstCord
            let placeValue = null;
            if(currentC.y > 0 && currentC.y <= boardSizeY && currentC.x >= 0 && currentC.x < boardSizeX){
                currentBoard[currentC.y][currentC.x] ? placeValue = currentBoard[currentC.y][currentC.x] : placeValue = null;

                if(placeValue != null){
                    validCoordinates.push(currentC);
                }

                for (let conectCoordinate of connectionsCoordinates(currentC.x, currentC.y)){
                    if(checkCordinate({x: conectCoordinate.x, y: conectCoordinate.y})){
                        let cordValue = currentBoard[conectCoordinate.y][conectCoordinate.x].split("-")[0]
                        if(cordValue == turnOwner) connection = true;
                    };
                }
                
            }

            if(placeValue != 'empty'){
                playValid = false;
            } 

        }

        if(plays.length < 2) connection = true

        playValid = playValid && connection;

        return {playValid, validCoordinates};

    }

    function testPlay(validCoordinates, owner, currentBoard){
        let pieceId = Math.ceil(Math.random() * Math.random() * 10000);
        let ownerPlayId = `${owner}-${pieceId}${validCoordinates.length}`;

        while(playsMade.includes(ownerPlayId)){
            pieceId = Math.ceil(Math.random() * Math.random() * 10000);
            ownerPlayId = `${owner}-${pieceId}${validCoordinates.length}`;
        }


        let newBoard = {...currentBoard}
        for (const cord of validCoordinates){
            const cordKey = cord.y;
            let cordValueList = [...newBoard[cord.y]];
            cordValueList[cord.x] = ownerPlayId;

            newBoard = {...newBoard, [cordKey]: cordValueList};
        }

        return {newBoard, ownerPlayId};
        
    }

    function placePlay(validCoordinates, owner, currentBoard){
        let {newBoard, ownerPlayId} = testPlay(validCoordinates, owner, currentBoard)

        const newPlayesMade = [...playsMade, ownerPlayId]

        setPlaysMade(newPlayesMade);

        setBoard(newBoard);
        setPreviewBoard(newBoard);
        
    }


    function showPreview(playValid, validCoordinates, currentBoard){
        let newBoard = {...currentBoard}
        let playIsValid = playValid ? 'valid' : 'invalid'
        for (const cord of validCoordinates){
            const cordKey = cord.y;
            let cordValueList = [...newBoard[cord.y]];
            cordValueList[cord.x] = `preview ${playIsValid}`;

            newBoard = {...newBoard, [cordKey]: cordValueList};
        }

        setPreviewBoard(newBoard);

    }


    useEffect(() => {
        checkEndGame(result, board);
    }, [turn])

    useEffect(() => {
        if(result == 'player' && !warPuzzleStatus.solved){
            dispatch(worldStateActions.setWarPuzzleSolved())
        }
    }, [result])



    useEffect(() => {
        if(turn == 'enemy' && result == null){
            let listOfPlays = [];
            const maxCordY = Object.keys(board).length;
            const maxCordX = board[1].length - 1;

           
            
            for(let opt of sizeOptions){
                if(lockBiggerIA && opt > 2) continue
                for(let cordY = 1; cordY <= maxCordY; cordY++){
                    for(let cordX = 0; cordX <= maxCordX; cordX++){

                        const {playValid, validCoordinates} = validatePlay({cdY: cordY, cdX: cordX}, opt, board);

                        if(playValid){
                            let coordinatesUse = {  2: [{x: cordX, y:cordY}, {x: cordX + 1, y:cordY}], 
                                                    5: [{x: cordX, y:cordY}, {x: cordX + 1, y:cordY}, {x: cordX -1, y:cordY}, 
                                                                {x: cordX, y:cordY + 1}, {x: cordX, y:cordY - 1},], 
                                                    9: [{x: cordX, y:cordY}, {x: cordX + 1, y:cordY +1}, 
                                                            {x: cordX + 1, y:cordY - 1}, {x: cordX - 1, y:cordY + 1}, 
                                                            {x: cordX - 1, y:cordY - 1},]
                                                } 


                            let score = 10 * coordinatesUse[opt].length;

                            score += (8 - ((cordY - Math.ceil(Object.keys(board).length / 2))**2 + (cordX - Math.floor(board[cordY].length / 2))**2));


                            score += 1

                            const coordinatesToVerifyForPoints = [
                                { x: cordX, y: cordY },

                                { x: cordX + 1, y: cordY },
                                { x: cordX - 1, y: cordY },
                                { x: cordX, y: cordY + 1 },
                                { x: cordX, y: cordY - 1 },
                                { x: cordX + 1, y: cordY + 1 },
                                { x: cordX + 1, y: cordY - 1 },
                                { x: cordX - 1, y: cordY + 1 },
                                { x: cordX - 1, y: cordY - 1 },
                              
                                { x: cordX - 2, y: cordY - 2 },
                                { x: cordX - 1, y: cordY - 2 },
                                { x: cordX,     y: cordY - 2 },
                                { x: cordX + 1, y: cordY - 2 },
                                { x: cordX + 2, y: cordY - 2 },
                              
                                { x: cordX - 2, y: cordY - 1 },
                                { x: cordX + 2, y: cordY - 1 },
                              
                                { x: cordX - 2, y: cordY },
                                { x: cordX + 2, y: cordY },
                              
                                { x: cordX - 2, y: cordY + 1 },
                                { x: cordX + 2, y: cordY + 1 },
                              
                                { x: cordX - 2, y: cordY + 2 },
                                { x: cordX - 1, y: cordY + 2 },
                                { x: cordX,     y: cordY + 2 },
                                { x: cordX + 1, y: cordY + 2 },
                                { x: cordX + 2, y: cordY + 2 },
                              ];


                            const {newBoard: resultBoard, ownerPlayId:_ } = testPlay(validCoordinates, 'enemy', board);

                            for(let cordForPoints of coordinatesToVerifyForPoints){
                                let boardSizeY = Object.keys(resultBoard).length
                                let boardSizeX = resultBoard[Math.max(...Object.keys(resultBoard).map((num) => Number(num)))].length
                                if(cordForPoints.y > 0 && cordForPoints.y <= boardSizeY && cordForPoints.x >= 0 && cordForPoints.x < boardSizeX){
                                    let boardHouseValue = resultBoard[cordForPoints.y][cordForPoints.x] ?? null
                                    if(boardHouseValue.includes('enemy')) score += 1
                                }
                            }

                            for (let cordValidCheckPoints of validCoordinates){

                                let {PlayerHouseScore, EnemyHouseScore, houseEmptyScorePlayer, houseEmptyScoreEnemy} = checkHouseScore({y: cordValidCheckPoints.y, x: cordValidCheckPoints.x}, resultBoard)

                                score += EnemyHouseScore

                            }

                            

                            if(playsMade.length > 5){
                                let numOfResponses = 0;
                                let responseTotalScore = 0;
                                for(let opt2 of sizeOptions){
                                    if(lockBigger && opt2 > 2) continue
                                    for(let cordY2 = 1; cordY2 <= maxCordY; cordY2++){
                                        for(let cordX2 = 0; cordX2 <= maxCordX; cordX2++){
                                            const {playValid: playValid2, validCoordinates: validCoordinates2} = validatePlay({cdY: cordY2, cdX: cordX2}, opt2, resultBoard, 'player');

                                            if(playValid2){

                                                const {newBoard: resultResponse, ownerPlayId:_ } = testPlay(validCoordinates2, 'player', resultBoard);

                                                let {PlayerScore: PlayerScore2,
                                                    EnemyScore: EnemyScore2, 
                                                    emptyScorePlayer: emptyScorePlayer2, 
                                                    emptyScoreEnemy: emptyScoreEnemy2} = checkTotalScore(resultResponse)


                                                if(PlayerScore2 >= EnemyScore2) {responseTotalScore += EnemyScore2 + emptyScoreEnemy2} else {responseTotalScore += EnemyScore2};

                                                numOfResponses += 1;

                                            }
                                        }
                                    }
                                }

                                score += responseTotalScore/((numOfResponses > 0)? numOfResponses : 1);
                            }

                            score = score > 0 ? score : 1;
                            for(let copie=0; copie <= score; copie++){
                                listOfPlays.push(validCoordinates);
                            }

                        }

                    }
                }
            }

            if(listOfPlays.length > 0){
                const play = listOfPlays[Math.floor(Math.random()*listOfPlays.length)]

                placePlay(play, 'enemy', board);

                if(!lockBiggerIA && play.length > 2) setLockBiggerIA(true);
                else if(lockBiggerIA && play.length < 3) setLockBiggerIA(false);
            }
            
            setTurn('player');

            
                
        }
    }, [turn, board, result])


   



    return (
        <div className="WarRoomChallenge">

            <div className="BoardDiv">
                {
                    Object.keys(board).map(
                        (cdY) => board[cdY].map(
                            (x, cdX) => <button 
                                            disabled={chosenOption == null}
                                            className={`boardPiece ${board[cdY][cdX]} ${previewBoard[cdY][cdX]}`} key={`${cdY}-${cdX}`} 
                                            onClick={() => {
                                                    handleClickBoard({cdX, cdY: Number(cdY)})
                                                }
                                            }
                                            onMouseEnter={() => {
                                                    if(chosenOption){
                                                        const {playValid, validCoordinates} = validatePlay({cdX, cdY: Number(cdY)}, chosenOption, board);
                                                        showPreview(playValid, validCoordinates, board);
                                                    }
                                                }
                                            }
                                            onMouseLeave={() => {
                                                setPreviewBoard(board)
                                                }
                                            }
                                            >

                                        </button>
                        )
                    )
                }
            </div>
            
            {!result && <div className="OptionsDiv">
                {sizeOptions.map((option) => <button disabled={lockBigger && option>2} className={`OptionButton ${chosenOption === option ? 'is-selected' : ''} ${lockBigger && option>2 ? 'disabled' : ''}`} key={option} onClick={() => handleClickOption(option)} >{option}</button>)}
            </div>}

            {result && <p>{result}</p>}

            <div className="ReturnButtonWarChallenge">
                <NextSceneButton destination='/game/stage3/warroom' buttonText='War Room' />
            </div>


        </div>
    )
}

export default WarRoomChallenge;