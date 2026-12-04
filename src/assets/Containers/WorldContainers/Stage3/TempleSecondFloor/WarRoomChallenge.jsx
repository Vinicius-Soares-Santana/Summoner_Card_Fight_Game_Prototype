import react, { useEffect, useState }  from 'react';
import { useNavigate } from 'react-router-dom';

function WarRoomChallenge(props){
    const [board, setBoard] =  useState({
                                        10: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        9: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        8: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        7: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        6: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        5: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        4: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        3: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        2: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        1: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],})

    const [previewBoard, setPreviewBoard] =  useState({
                                        10: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        9: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        8: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        7: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        6: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        5: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        4: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        3: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        2: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
                                        1: ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],})
    const [chosenOption, setChosenoption] = useState(null);
    const [playsMade, setPlaysMade] = useState({});
    const [turn, setTurn] = useState('player');
    const [result, setResult] = useState(null);
    const sizeOptions = [2, 5, 9];

    
    

    function handleClickBoard(coordinates){
        const {playValid, validCoordinates} = validatePlay(coordinates, chosenOption, board);
        if(playValid){
            placePlay(validCoordinates, 'player', board);
            setPreviewBoard(board);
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

    function checkHouseScore(mainCoord){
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

                let {PlayerHouseScore, EnemyHouseScore, houseEmptyScorePlayer, houseEmptyScoreEnemy} = checkHouseScore({y: cordY, x: cordX})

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
        
        for(let opt of sizeOptions){
            for(let cordY = 1; cordY <= maxCordY; cordY++){
                for(let cordX = 0; cordX <= maxCordX; cordX++){

                    const {playValid, validCoordinates} = validatePlay({cdX: cordX, cdY: cordY}, opt, board);
                    if(playValid) SetResult = false;
                }
            }
        }


        if(result == null && SetResult){
            let {PlayerScore, EnemyScore, emptyScorePlayer, emptyScoreEnemy} = checkTotalScore(board)

            if(PlayerScore > EnemyScore){EnemyScore += emptyScoreEnemy} else {PlayerScore+=emptyScorePlayer}

            if(PlayerScore > EnemyScore) setResult('player');
            if(PlayerScore < EnemyScore) setResult('enemy');
            if(PlayerScore == EnemyScore) setResult('enemy');
        }
    }

    function validatePlay(Coordinates, numberChosen, currentBoard){
        const {cdX, cdY} = Coordinates;
        const coordinatesToVerify = [   {x: cdX, y:cdY}, {x: cdX + 1, y:cdY}, {x: cdX -1, y:cdY}, 
                                        {x: cdX, y:cdY + 1}, {x: cdX, y:cdY - 1}, {x: cdX + 1, y:cdY +1}, 
                                        {x: cdX + 1, y:cdY - 1}, {x: cdX - 1, y:cdY + 1}, {x: cdX - 1, y:cdY - 1}, ]

        let playValid = true;
        let validCoordinates = [];

        for (let i=0; i<numberChosen; i++){
            let boardSizeY = Object.keys(currentBoard).length
            let boardSizeX = currentBoard[Math.max(...Object.keys(currentBoard).map((num) => Number(num)))].length
            const currentC = coordinatesToVerify[i]
            let placeValue = null;
            if(currentC.y > 0 && currentC.y <= boardSizeY && currentC.x >= 0 && currentC.x < boardSizeX){
                currentBoard[currentC.y][currentC.x] ? placeValue = currentBoard[currentC.y][currentC.x] : placeValue = null;

                if(placeValue != null){
                    validCoordinates.push(currentC);
                }
                
            }

            if(placeValue != 'empty'){
                playValid = false;
            } 
        }

        return {playValid, validCoordinates};

    }

    function testPlay(validCoordinates, owner, currentBoard){
        const pieceId = Math.ceil(Math.random() * Math.random() * 10000);
        const ownerPlayId = `${owner}-${pieceId}`;
        let newBoard = {...currentBoard}
        for (const cord of validCoordinates){
            const cordKey = cord.y;
            let cordValueList = [...newBoard[cord.y]];
            cordValueList[cord.x] = ownerPlayId;

            newBoard = {...newBoard, [cordKey]: cordValueList};
        }

        return newBoard;
        
    }

    function placePlay(validCoordinates, owner, currentBoard){
        let newBoard = testPlay(validCoordinates, owner, currentBoard)

        setBoard(newBoard);
        setPreviewBoard(newBoard);
        checkEndGame(result, newBoard);
        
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
        if(turn == 'enemy' && result == null){
            let listOfPlays = [];
            const maxCordY = Object.keys(board).length;
            const maxCordX = board[1].length - 1;
            
            for(let opt of sizeOptions){
                for(let cordY = 1; cordY <= maxCordY; cordY++){
                    for(let cordX = 0; cordX <= maxCordX; cordX++){

                        const {playValid, validCoordinates} = validatePlay({cdY: cordY, cdX: cordX}, opt, board);

                        if(playValid){
                            let score = 10 * opt;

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


                            const resultBoard = testPlay(validCoordinates, 'enemy', board);

                            for(let cordForPoints of coordinatesToVerifyForPoints){
                                let boardSizeY = Object.keys(resultBoard).length
                                let boardSizeX = resultBoard[Math.max(...Object.keys(resultBoard).map((num) => Number(num)))].length
                                if(cordForPoints.y > 0 && cordForPoints.y <= boardSizeY && cordForPoints.x >= 0 && cordForPoints.x < boardSizeX){
                                    let boardHouseValue = resultBoard[cordForPoints.y][cordForPoints.x] ?? null
                                    if(boardHouseValue.includes('enemy')) score += 1
                                }
                            }

                            for (let cordValidCheckPoints of validCoordinates){

                                let {PlayerHouseScore, EnemyHouseScore, houseEmptyScorePlayer, houseEmptyScoreEnemy} = checkHouseScore({y: cordY, x: cordX})

                                score += PlayerHouseScore
                                
                            }

                            

                            for(let opt2 of sizeOptions){
                                for(let cordY2 = 1; cordY2 <= maxCordY; cordY2++){
                                    for(let cordX2 = 0; cordX2 <= maxCordX; cordX2++){
                                        const {playValid: playValid2, validCoordinates: validCoordinates2} = validatePlay({cdY: cordY2, cdX: cordX2}, opt2, resultBoard);
                                        if(playValid2){

                                            const resultResponse = testPlay(validCoordinates2, 'player', resultBoard);

                                            let playerScoreCount = 0;
                                            let enemyScoreCount = 0;

                                            for(let yHouses of Object.keys(resultResponse)){
                                                for(let xHouse of resultResponse[yHouses]){
                                                    if(xHouse.includes('player')){
                                                        playerScoreCount += 1;
                                                    } 
                                                    if(xHouse.includes('enemy')){{
                                                        enemyScoreCount += 1;
                                                    }}
                                                }
                                            }

                                            if(playerScoreCount < enemyScoreCount) score += 1;

                                        }
                                    }
                                }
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
            
            <div className="OptionsDiv">
                {sizeOptions.map((option) => <button className={`OptionButton`} key={option} onClick={() => handleClickOption(option)} >{option}</button>)}
            </div>


        </div>
    )
}

export default WarRoomChallenge;