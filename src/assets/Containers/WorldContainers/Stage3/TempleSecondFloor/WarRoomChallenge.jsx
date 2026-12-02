import react, { useEffect, useState }  from 'react';
import { useNavigate } from 'react-router-dom';

function WarRoomChallenge(props){
    const [boardCordinates, setBoardCordinates] = useState(null);

    const board =  {1: [null, null, null, null, null],
                    2: [null, null, null, null, null],
                    3: [null, null, null, null, null],
                    4: [null, null, null, null, null],
                    5: [null, null, null, null, null],}
    

    function handleClickBoard(coordinates){
        setBoardCordinates(coordinates)
    }

    return (
        <div className="WarRoomChallenge">

            {
                Object.keys(board).map(
                    (y) => board[y].map(
                        (x, indexX) => <button className="boardPiece" key={`${y}-${indexX}`} onClick={() => handleClickBoard({x, y})}>{x ? x : " "}</button>
                    )
                )
            }

        </div>
    )
}

export default WarRoomChallenge;