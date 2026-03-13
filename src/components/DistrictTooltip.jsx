import React from 'react';
import './DistrictTooltip.css';

/**
 * DistrictTooltip component - Shows travel destinations when hovering over a district
 * @param {Object} props - Component props
 * @param {Object} props.district - District data containing name, destinations, description
 * @param {Object} props.position - Tooltip position {x, y}
 * @param {boolean} props.visible - Whether tooltip should be visible
 */
const DistrictTooltip = ({ district, position, visible }) => {
  if (!visible || !district) return null;

  return (
    <div 
      className="district-tooltip"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`
      }}
    >
      <div className="tooltip-header">
        <h3 className="district-name">{district.name}</h3>
        {district.capital && <span className="capital-badge">Capital</span>}
      </div>
      
      <p className="district-description">{district.description}</p>
      
      <div className="destinations">
        <h4>Popular Destinations:</h4>
        <ul className="destinations-list">
          {district.destinations.map((destination, index) => (
            <li key={index} className="destination-item">
              <span className="destination-icon">📍</span>
              {destination}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DistrictTooltip;
