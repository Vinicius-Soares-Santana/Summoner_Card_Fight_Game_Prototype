import react, { useEffect, useState }  from 'react';
import { useNavigate } from 'react-router-dom';

function WarRoomChallenge(props){
    const [board, setBoard] =  useState({5: ['empty', 'empty', 'empty', 'empty', 'empty'],
                                        4: ['empty', 'empty', 'empty', 'empty', 'empty'],
                                        3: ['empty', 'empty', 'empty', 'empty', 'empty'],
                                        2: ['empty', 'empty', 'empty', 'empty', 'empty'],
                                        1: ['empty', 'empty', 'empty', 'empty', 'empty'],})

    const [previewBoard, setPreviewBoard] =  useState({ 5: ['empty', 'empty', 'empty', 'empty', 'empty'],
                                                        4: ['empty', 'empty', 'empty', 'empty', 'empty'],
                                                        3: ['empty', 'empty', 'empty', 'empty', 'empty'],
                                                        2: ['empty', 'empty', 'empty', 'empty', 'empty'],
                                                        1: ['empty', 'empty', 'empty', 'empty', 'empty'],})
    const [chosenOption, setChosenoption] = useState(null);
    const [turn, setTurn] = useState('player');
    const sizeOptions = [1, 5, 9];

    
    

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

    function validatePlay(Coordinates, numberChosen, currentBoard){
        const {cdX, cdY} = Coordinates;
        const coordinatesToVerify = [   {x: cdX, y:cdY}, {x: cdX + 1, y:cdY}, {x: cdX -1, y:cdY}, 
                                        {x: cdX, y:cdY + 1}, {x: cdX, y:cdY - 1}, {x: cdX + 1, y:cdY +1}, 
                                        {x: cdX + 1, y:cdY - 1}, {x: cdX - 1, y:cdY + 1}, {x: cdX - 1, y:cdY - 1}, ]

        let playValid = true;
        let validCoordinates = [];

        for (let i=0; i<numberChosen; i++){
            const currentC = coordinatesToVerify[i]
            let placeValue = null;
            if(currentC.y > 0 && currentC.y < 6 && currentC.x >=0 && currentC.x < 5){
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
        let newBoard = {...currentBoard}
        for (const cord of validCoordinates){
            const cordKey = cord.y;
            let cordValueList = [...newBoard[cord.y]];
            cordValueList[cord.x] = owner;

            newBoard = {...newBoard, [cordKey]: cordValueList};
        }

        return newBoard;
        
    }

    function placePlay(validCoordinates, owner, currentBoard){
        let newBoard = testPlay(validCoordinates, owner, currentBoard)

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
        if(turn == 'enemy'){
            let listOfPlays = [];
            const maxCordY = Object.keys(board).length;
            const maxCordX = board[1].length - 1;
            
            for(let opt of sizeOptions){
                for(let cordY = 1; cordY <= maxCordY; cordY++){
                    for(let cordX = 0; cordX <= maxCordX; cordX++){

                        const {playValid, validCoordinates} = validatePlay({cdY: cordY, cdX: cordX}, opt, board);

                        if(playValid){
                            let score = 10;

                            score += (8 - ((cordY - Math.floor(Object.keys(board).length / 2))**2 + (cordX - Math.floor(board[cordX2].length / 2)**2)));

                            score += opt

                            const resultBoard = testPlay(validCoordinates, 'enemy', board);

                            for( opt2 of sizeOptions){
                                for(let cordY2 = 1; cordY2 <= maxCordY; cordY2++){
                                    for(let cordX2 = 0; cordX2 <= maxCordX; cordX2++){
                                        const {playValid2: playValid, validCoordinates2: validCoordinates} = validatePlay({cdY: cordY2, cdX: cordX2}, opt2, resultBoard);
                                        if(playValid2){

                                            const resultResponse = testPlay(validCoordinates2, 'player', resultBoard);

                                            let playerScoreCount = 0;
                                            let enemyScoreCount = 0;

                                            for(let yHouses of Object.keys(resultResponse)){
                                                for(let xHouse of resultResponse[yHouses]){
                                                    if(xHouse == 'player'){
                                                        score -= 1;
                                                        playerScoreCount += 1;
                                                    } 
                                                    if(xHouse == 'enemy'){{
                                                        score += 1;
                                                        enemyScoreCount += 1;
                                                    }}
                                                }
                                            }

                                            if(playerScoreCount > enemyScoreCount) score -= 5;

                                        }
                                    }
                                }
                            }

                            for(let copie=0; copie <= score; copie++){
                                listOfPlays.push({cdY: cordY, cdX: cordX});
                            }

                        }

                    }
                }
            }

            if(listOfPlays.length > 0){
                const play = listOfPlays[Math.floor(Math.random()*listOfPlays.length)]

                const {finalValidResult: playValid, finalValidCoordinates: validCoordinates} = validatePlay({cdY: cordY2, cdX: cordX2}, opt2, resultBoard);

                placePlay(finalValidCoordinates, 'enemy', finalValidResult)
            }
            
            setTurn('player');
                
        }
    }, [turn, board])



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