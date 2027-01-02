import {Tooltip, Grow} from '@mui/material';
import { useState, useContext } from 'react';
import {watchlist} from '../Data/data';
import {BarChartOutlined, KeyboardArrowDown, KeyboardArrowUp, More, MoreHoriz} from '@mui/icons-material';
import GeneralContext from "./GeneralContext"; 

function WatchList() {
    return ( 
        <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts">{watchlist.length}/ 50</span>
      </div>

      <ul className="list">
          {watchlist.map((stock,index)=>{
            return (
              <WatchlistItem stock={stock} key={index}/>
          )})}
      </ul>
    </div>
     );
}

export default WatchList;     

const  WatchlistItem=({stock}) => {
  const [showMouseActions, setShowMouseActions] = useState(false);

  const handleMouseEnter = (event)=>{
    setShowMouseActions(true);
  }

  const handleMouseLeave = (event)=>{
    setShowMouseActions(false);
  }
  return ( 
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        <div className='item'>
            <p className={stock.isDown? "down":"up"}>{stock.name}</p>
            <div className='item-info'>
                <span className='percent'>{stock.percent}</span>
                {stock.isDown? (<KeyboardArrowDown className="down"/>) :(< KeyboardArrowUp className="down"/>) }
                <span className='price'>{stock.price}</span>
            </div>
        </div>
        {showMouseActions && <WatchlistActions uid={stock.name}/>}
    </li>
   );
}

const WatchlistActions = ({uid}) =>{
 const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };
    return(
      <span className='actions'>
          <span>
            <Tooltip title="Buy(B)" placement='top' arrow TransitionComponent={Grow} onClick={handleBuyClick}>
              <button className='buy'>Buy</button>
            </Tooltip>
            <Tooltip title="Sell(s)" placement='top' arrow TransitionComponent={Grow}>
              <button className='sell'>Sell</button>
            </Tooltip>
            <Tooltip title="Analytics" placement='top' arrow TransitionComponent={Grow}>
              <button className='action'>
                <BarChartOutlined className='icon'/>
              </button>
            </Tooltip>
            <Tooltip title="More" placement='top' arrow TransitionComponent={Grow}>
              <button className='action'>
                <MoreHoriz className='icon'/>
              </button>
            </Tooltip>
          </span>
      </span>
    )
}


