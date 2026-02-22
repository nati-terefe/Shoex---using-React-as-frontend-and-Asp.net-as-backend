// FilterButtons.js
import React from 'react';
import './Filterbutton.css';

const Filterbuttons = ({ onFilterChange }) => {
    return (
        <div className="filter-container">
          <div className="filter-buttons">
            <button onClick={() => onFilterChange('all')}>All</button>
            <button onClick={() => onFilterChange('male')}>Men</button>
            <button onClick={() => onFilterChange('female')}>Women</button>
            <button onClick={() => onFilterChange('accessories')}>Accessories</button>
            </div>
            <div className="color-buttons">
              <button style={{ backgroundColor: 'red', borderRadius: '200px',marginRight: '8px'}}   onClick={() => onFilterChange('red')}></button>
              <button style={{ backgroundColor: 'black', borderRadius: '200px',marginRight: '8px'}}    onClick={() => onFilterChange('black')}></button>
              <button style={{ backgroundColor: 'blue', borderRadius: '200px',marginRight: '8px'}}   onClick={() => onFilterChange('blue')}></button>
              <button style={{ backgroundColor: 'green', borderRadius: '200px',marginRight: '8px'}}   onClick={() => onFilterChange('green')}></button>
              <button style={{ backgroundColor: 'pink', borderRadius: '200px',marginRight: '8px'}}   onClick={() => onFilterChange('pink')}></button>
              <button style={{ backgroundColor: 'white', borderRadius: '200px',marginRight: '8px'}}   onClick={() => onFilterChange('white')}></button>
            </div>
           <div className="shoestype-buttons">
           <button onClick={() => onFilterChange('running')}>Running</button>
            <button onClick={() => onFilterChange('football')}>Football</button>
            <button onClick={() => onFilterChange('basketball')}>Basketball</button>
            <button onClick={() => onFilterChange('tennis')}>Tennis</button>
           </div>
            
        </div>
      );
};

export default Filterbuttons;
