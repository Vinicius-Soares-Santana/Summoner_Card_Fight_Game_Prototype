import react, { useEffect, useState }  from 'react';
import { useNavigate } from 'react-router-dom';

function WarRoomChallenge(props){
    const [board, setBoard] =  useState({5: [null, null, null, null, null],
                                        4: [null, null, null, null, null],
                                        3: [null, null, null, null, null],
                                        2: [null, null, null, null, null],
                                        1: [null, null, null, null, null],})
    const [boardCordinates, setBoardCordinates] = useState(null);
    const [chosenOption, setChosenoption] = useState(null);
    const [turn, setTurn] = useState('player');
    const sizeOptions = [1, 5, 9];

    
    

    function handleClickBoard(coordinates){
        setBoardCordinates(coordinates);
    }

    function handleClickOption(Op){
        setChosenoption(Op);
    }

    function validatePlay(Coordinates, numberChosen, currentBoard){
        const {cdX, cdY} = Coordinates;
        const coordinatesToVerify = [   {x: cdX, y:cdY}, {x: cdX + 1, y:cdY}, {x: cdX -1, y:cdY}, 
                                        {x: cdX, y:cdY + 1}, {x: cdX, y:cdY - 1}, {x: cdX + 1, y:cdY +1}, 
                                        {x: cdX + 1, y:cdY - 1}, {x: cdX - 1, y:cdY + 1}, {x: cdX - 1, y:cdY + 1}, ]

        let playValid = true;
        let validCoordinates = [];

        for (const i=0; i<numberChosen; i++){
            const currentC = coordinatesToVerify[i]
            const placeValue = currentBoard[currentC.y][currentC.x] ?? null

            if(currentC.y > 0 && currentC.x >= 0) validCoordinates.push(currentC);
            if(placeValue != null) playValid = false;
        }

        return playValid, validCoordinates;

    }

    function placePlay(validCoordinates, owner){
        for (const cord of validCoordinates){
            const cordKey = cord.y;
            let cordValueList = [...board[cord.y]];
            cordValueList[cord.x] = owner;

            setBoard({...board, cordKey: cordValueList})
        }
        
    }

    return (
        <div className="WarRoomChallenge">

            <div className="BoardDiv">
                {
                    Object.keys(board).map(
                        (y) => board[y].map(
                            (x, indexX) => <button className="boardPiece" key={`${y}-${indexX}`} onClick={() => handleClickBoard({indexX, y})}></button>
                        )
                    )
                }
            </div>
            
            <div className="OptionsDiv">
                {sizeOptions.map((option) => <button className="OptionButton" key={option} onClick={() => handleClickOption(option)} >{option}</button>)}
            </div>


        </div>
    )
}

export default WarRoomChallenge;