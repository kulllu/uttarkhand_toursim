import React, { useState, useRef, useEffect } from 'react';
import DistrictTooltip from './DistrictTooltip';
import { districts } from '../data/districts';
import './UttarakhandMap.css';

// Import all district SVGs as strings
import DehradunSVG from '../assets/Dehradun.svg?raw';
import ChamoliSVG from '../assets/Chamoli.svg?raw';
import ChampawatSVG from '../assets/Champawat.svg?raw';
import HaridwarSVG from '../assets/Haridwar.svg?raw';
import NainitalSVG from '../assets/Nainital.svg?raw';
import PithoragarhSVG from '../assets/Pithoragarh.svg?raw';
import RudrSVG from '../assets/Rudr.svg?raw';
import TehriSVG from '../assets/Tehri.svg?raw';
import USinghNagarSVG from '../assets/U.Singh Nagar.svg?raw';
import UttarkashiSVG from '../assets/Uttarkashi.svg?raw';
import AlmoraSVG from '../assets/almora.svg?raw';
import PauriSVG from '../assets/pauri.svg?raw';
import BageshwarSVG from '../assets/Bageshwar.svg?raw';

// Your exact coordinates
const districtData = {
  uttarkashi: { x: 177, y: 54, width: 100, height: 120 },
  chamoli: { x: 249, y: 82, width: 100, height: 91 },
  tehri: { x: 189, y: 97, width: 100, height: 62 },
  pithoragarh: { x: 293, y: 102, width: 90, height: 111 },
  champawat: { x: 292, y: 196, width: 80, height: 39 },
  bageshwar: { x: 274, y: 137, width: 85, height: 52 },
  pauri: { x: 202, y: 139, width: 100, height: 68 },
  haridwar: { x: 175, y: 143, width: 83, height: 70 },
  dehradun: { x: 168, y: 90, width: 97, height: 82 },
  almora: { x: 249, y: 162, width: 90, height: 44 },
  nainital: { x: 239, y: 190, width: 85, height: 50 },
  rudraprayag: { x: 242, y: 102, width: 75, height: 40 },
  ussingarh: { x: 232, y: 207, width: 100, height: 58 },
};

// District SVG string mapping
const districtSVGs = {
  dehradun: DehradunSVG,
  chamoli: ChamoliSVG,
  champawat: ChampawatSVG,
  haridwar: HaridwarSVG,
  nainital: NainitalSVG,
  pithoragarh: PithoragarhSVG,
  rudraprayag: RudrSVG,
  tehri: TehriSVG,
  ussingarh: USinghNagarSVG,
  uttarkashi: UttarkashiSVG,
  almora: AlmoraSVG,
  pauri: PauriSVG,
  bageshwar: BageshwarSVG,
};

// Extract path data from SVG strings
const extractPathFromSVG = (svgString) => {
  const pathMatch = svgString.match(/d="([^"]*)"/);
  return pathMatch ? pathMatch[1] : '';
};

// District information for enhanced functionality
const districtInfo = {
  dehradun: {
    description: "Capital city of Uttarakhand, known for educational institutions and scenic beauty",
    attractions: ["Forest Research Institute", "Robber's Cave", "Sahastradhara"],
    bestTime: "March to June, September to November"
  },
  chamoli: {
    description: "Gateway to Badrinath and Hemkund Sahib pilgrimage sites",
    attractions: ["Valley of Flowers", "Auli", "Badrinath Temple"],
    bestTime: "May to October"
  },
  haridwar: {
    description: "Sacred city where Ganges enters the plains, major pilgrimage center",
    attractions: ["Har Ki Pauri", "Mansa Devi Temple", "Chandi Devi Temple"],
    bestTime: "October to April"
  },
  nainital: {
    description: "Beautiful hill station famous for Naini Lake and pleasant weather",
    attractions: ["Naini Lake", "Naina Devi Temple", "Snow View Point"],
    bestTime: "March to June, September to November"
  },
  tehri: {
    description: "Home to Tehri Dam, one of Asia's largest hydroelectric projects",
    attractions: ["Tehri Dam", "New Tehri Town", "Dhanaulti"],
    bestTime: "Throughout the year"
  },
  pithoragarh: {
    description: "Gateway to Kailash Mansarovar Yatra and Little Tibet",
    attractions: ["Pithoragarh Fort", "Chandak", "Thal Kedar"],
    bestTime: "March to June, September to November"
  },
  almora: {
    description: "Cultural heart of Kumaon region with rich heritage and traditions",
    attractions: ["Bright End Corner", "Kasar Devi Temple", "Deer Park"],
    bestTime: "March to June, September to November"
  },
  rudraprayag: {
    description: "Confluence of Alaknanda and Mandakini rivers, named after Lord Shiva",
    attractions: ["Kedarnath", "Tungnath Temple", "Rudranath Temple"],
    bestTime: "May to October"
  },
  uttarkashi: {
    description: "Sacred town on banks of Bhagirathi river, gateway to Gangotri",
    attractions: ["Gangotri Temple", "Nachiketa Tal", "Harsil"],
    bestTime: "May to October"
  },
  champawat: {
    description: "Historical town believed to be the place where Kurmavatar incarnated",
    attractions: ["Nagnath Temple", "Kranteshwar Mahadev", "Barahi Temple"],
    bestTime: "Throughout the year"
  },
  bageshwar: {
    description: "Confluence of Saryu and Gomti rivers, important religious center",
    attractions: ["Bagnath Temple", "Chandika Temple", "Kanda"],
    bestTime: "Throughout the year"
  },
  pauri: {
    description: "Picturesque hill station offering panoramic Himalayan views",
    attractions: ["Khirsu", "Adwani", "Kaleshwar Mahadev"],
    bestTime: "March to June, September to November"
  },
  ussingarh: {
    description: "Known for Jim Corbett National Park and diverse wildlife",
    attractions: ["Jim Corbett National Park", "Corbett Falls", "Garjia Temple"],
    bestTime: "November to June"
  }
};

/**
 * UttarakhandMap component - Enhanced interactive SVG map
 */
const UttarakhandMap = () => {
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const districtRefs = useRef({});

  // Handle mouse enter on district
  const handleDistrictMouseEnter = (districtId, event) => {
    setHoveredDistrict(districtId);
    const rect = event.target.getBoundingClientRect();
    setTooltipPosition({
      x: rect.left + rect.width / 2,
      y: rect.top - 10
    });
  };

  // Handle mouse leave from district
  const handleDistrictMouseLeave = (districtId) => {
    setHoveredDistrict(null);
  };

  // Handle district click
  const handleDistrictClick = (districtId) => {
    setSelectedDistrict(districtId);
  };

  // Close district info
  const closeDistrictInfo = () => {
    setSelectedDistrict(null);
  };

  return (
    <div className={`uttarakhand-map-container ${selectedDistrict ? 'two-column-layout' : ''}`}>
      {/* Map Column */}
      <div className="map-column">
        <div className="map-wrapper">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1000 700"
            preserveAspectRatio="xMidYMid meet"
            className="district-svg"
          >
            {/* Render each district as SVG path */}
            {Object.entries(districtData)
              .sort(([,a], [,b]) => a.y - b.y) // Sort by y position (top to bottom)
              .map(([districtId, data]) => {
                const district = districts[districtId];
                const svgString = districtSVGs[districtId];
                const pathData = extractPathFromSVG(svgString);
                
                if (!district || !pathData) return null;

                return (
                  <g 
                    key={districtId}
                    transform={`translate(${data.x * 2}, ${data.y * 2})`}
                    onMouseEnter={(e) => handleDistrictMouseEnter(districtId, e)}
                    onMouseLeave={() => handleDistrictMouseLeave(districtId)}
                    onClick={() => handleDistrictClick(districtId)}
                    style={{ cursor: 'pointer' }}
                    ref={(ref) => districtRefs.current[districtId] = ref}
                    className={`district-group ${selectedDistrict === districtId ? 'selected' : ''} ${selectedDistrict && selectedDistrict !== districtId ? 'dimmed' : ''}`}
                  >
                    <path
                      d={pathData}
                      fill={
                        selectedDistrict === districtId ? "#2ECC71" :
                        hoveredDistrict === districtId ? "#3498DB" : "#E74C3C"
                      }
                      stroke={selectedDistrict === districtId ? "#ffffff" : "#2C3E50"}
                      strokeWidth={selectedDistrict === districtId ? "3" : hoveredDistrict === districtId ? "2" : "1"}
                      style={{ 
                        transition: 'all 0.3s ease',
                        filter: selectedDistrict === districtId ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' : 'none'
                      }}
                      className="district-path"
                    />
                  </g>
                );
              })}
          </svg>
        </div>
      </div>

      {/* Info Column - Only show when district is selected */}
      {selectedDistrict && (
        <div className="info-column">
          <div className="info-header">
            <div className="header-main">
              <h2>{districts[selectedDistrict]?.name || selectedDistrict}</h2>
              <div className="district-badge">Selected District</div>
            </div>
            <button className="close-btn" onClick={closeDistrictInfo}>×</button>
          </div>
          
          <div className="info-content">
            {/* Hero Section */}
            <div className="hero-section">
              <div className="hero-content">
                <div className="hero-icon">🏔️</div>
                <h3>Discover {districts[selectedDistrict]?.name || selectedDistrict}</h3>
                <p className="hero-description">
                  {districtInfo[selectedDistrict]?.description || 'Explore this beautiful district of Uttarakhand'}
                </p>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">13</span>
                  <span className="stat-label">Districts</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">4.5★</span>
                  <span className="stat-label">Rating</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">2024</span>
                  <span className="stat-label">Best Year</span>
                </div>
              </div>
            </div>
            
            {districtInfo[selectedDistrict] && (
              <div className="info-sections">
                {/* Attractions Section */}
                <div className="info-section attractions-section">
                  <div className="section-header">
                    <div className="header-left">
                      <span className="section-icon">🏛️</span>
                      <h4>Top Attractions</h4>
                    </div>
                    <span className="section-count">{districtInfo[selectedDistrict].attractions.length} Places</span>
                  </div>
                  <div className="attractions-grid">
                    {districtInfo[selectedDistrict].attractions.map((attraction, index) => (
                      <div key={index} className="attraction-card">
                        <div className="attraction-number">{index + 1}</div>
                        <div className="attraction-content">
                          <span className="attraction-icon">📍</span>
                          <span className="attraction-name">{attraction}</span>
                        </div>
                        <div className="attraction-action">
                          <span className="view-btn">View</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Best Time Section */}
                <div className="info-section time-section">
                  <div className="section-header">
                    <div className="header-left">
                      <span className="section-icon">📅</span>
                      <h4>Best Time to Visit</h4>
                    </div>
                  </div>
                  <div className="time-card">
                    <div className="time-visual">
                      <div className="calendar-icon">🗓️</div>
                      <div className="seasons">
                        <div className="season active">Spring</div>
                        <div className="season active">Summer</div>
                        <div className="season">Monsoon</div>
                        <div className="season active">Autumn</div>
                        <div className="season">Winter</div>
                      </div>
                    </div>
                    <div className="time-details">
                      <p className="time-text">{districtInfo[selectedDistrict].bestTime}</p>
                      <div className="time-highlights">
                        <div className="highlight">
                          <span className="highlight-icon">🌡️</span>
                          <span>Pleasant Weather</span>
                        </div>
                        <div className="highlight">
                          <span className="highlight-icon">📸</span>
                          <span>Great Photography</span>
                        </div>
                        <div className="highlight">
                          <span className="highlight-icon">🥾</span>
                          <span>Perfect for Trekking</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Facts Section */}
                <div className="info-section facts-section">
                  <div className="section-header">
                    <div className="header-left">
                      <span className="section-icon">🎯</span>
                      <h4>Quick Facts</h4>
                    </div>
                  </div>
                  <div className="facts-grid-enhanced">
                    <div className="fact-card">
                      <div className="fact-icon">🏞️</div>
                      <div className="fact-content">
                        <span className="fact-label">Type</span>
                        <span className="fact-value">Tourist Destination</span>
                      </div>
                    </div>
                    <div className="fact-card">
                      <div className="fact-icon">🗺️</div>
                      <div className="fact-content">
                        <span className="fact-label">Region</span>
                        <span className="fact-value">{selectedDistrict}</span>
                      </div>
                    </div>
                    <div className="fact-card">
                      <div className="fact-icon">🚗</div>
                      <div className="fact-content">
                        <span className="fact-label">Accessibility</span>
                        <span className="fact-value">Good</span>
                      </div>
                    </div>
                    <div className="fact-card">
                      <div className="fact-icon">⭐</div>
                      <div className="fact-content">
                        <span className="fact-label">Popular For</span>
                        <span className="fact-value">Natural Beauty</span>
                      </div>
                    </div>
                    <div className="fact-card">
                      <div className="fact-icon">🏔️</div>
                      <div className="fact-content">
                        <span className="fact-label">Elevation</span>
                        <span className="fact-value">2,100m</span>
                      </div>
                    </div>
                    <div className="fact-card">
                      <div className="fact-icon">👥</div>
                      <div className="fact-content">
                        <span className="fact-label">Best For</span>
                        <span className="fact-value">Adventure Lovers</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="action-section">
                  <h4>Plan Your Visit</h4>
                  <div className="action-buttons">
                    <button className="action-btn primary">
                      <span className="btn-icon">📅</span>
                      <span>Book Trip</span>
                    </button>
                    <button className="action-btn secondary">
                      <span className="btn-icon">🗺️</span>
                      <span>Get Directions</span>
                    </button>
                    <button className="action-btn tertiary">
                      <span className="btn-icon">💾</span>
                      <span>Save District</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tooltip */}
      {hoveredDistrict && (
        <DistrictTooltip
          district={districts[hoveredDistrict]}
          position={tooltipPosition}
        />
      )}
    </div>
  );
};

export default UttarakhandMap;
