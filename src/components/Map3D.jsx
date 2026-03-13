import React, { useState } from 'react';
import './Map3D.css';

const Map3D = () => {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [hoveredDistrict, setHoveredDistrict] = useState(null);

  // Uttarakhand districts with realistic map positions and shapes
  const districts = [
    { id: 'dehradun', name: 'Dehradun', x: 25, y: 50, width: 80, height: 60, shape: 'polygon', points: '0,20 20,0 60,0 80,20 80,50 60,60 20,60 0,40', color: '#FF6B6B' },
    { id: 'haridwar', name: 'Haridwar', x: 45, y: 70, width: 70, height: 50, shape: 'polygon', points: '0,20 15,0 55,0 70,20 70,40 55,50 15,50 0,30', color: '#4ECDC4' },
    { id: 'nainital', name: 'Nainital', x: 65, y: 35, width: 75, height: 55, shape: 'polygon', points: '0,25 20,0 55,0 75,25 75,40 55,55 20,55 0,30', color: '#45B7D1' },
    { id: 'mussoorie', name: 'Mussoorie', x: 20, y: 45, width: 60, height: 45, shape: 'polygon', points: '0,20 15,0 45,0 60,20 60,35 45,45 15,45 0,25', color: '#96CEB4' },
    { id: 'rishikesh', name: 'Rishikesh', x: 35, y: 60, width: 55, height: 40, shape: 'polygon', points: '0,15 10,0 45,0 55,15 55,30 45,40 10,40 0,25', color: '#FFEAA7' },
    { id: 'badrinath', name: 'Badrinath', x: 75, y: 15, width: 65, height: 50, shape: 'polygon', points: '0,25 15,0 50,0 65,25 65,35 50,50 15,50 0,30', color: '#DDA0DD' },
    { id: 'kedarnath', name: 'Kedarnath', x: 70, y: 20, width: 60, height: 45, shape: 'polygon', points: '0,20 12,0 48,0 60,20 60,30 48,45 12,45 0,25', color: '#98D8C8' },
    { id: 'gangotri', name: 'Gangotri', x: 80, y: 10, width: 55, height: 40, shape: 'polygon', points: '0,20 10,0 45,0 55,20 55,25 45,40 10,40 0,25', color: '#FFB6C1' },
    { id: 'yamunotri', name: 'Yamunotri', x: 85, y: 5, width: 50, height: 35, shape: 'polygon', points: '0,15 8,0 42,0 50,15 50,20 42,35 8,35 0,20', color: '#87CEEB' },
    { id: 'chamoli', name: 'Chamoli', x: 72, y: 25, width: 70, height: 55, shape: 'polygon', points: '0,25 18,0 52,0 70,25 70,40 52,55 18,55 0,30', color: '#F0E68C' },
    { id: 'pithoragarh', name: 'Pithoragarh', x: 88, y: 20, width: 60, height: 50, shape: 'polygon', points: '0,25 12,0 48,0 60,25 60,35 48,50 12,50 0,30', color: '#FFA07A' },
    { id: 'almora', name: 'Almora', x: 75, y: 30, width: 65, height: 50, shape: 'polygon', points: '0,25 15,0 50,0 65,25 65,35 50,50 15,50 0,30', color: '#20B2AA' },
    { id: 'bageshwar', name: 'Bageshwar', x: 80, y: 28, width: 55, height: 45, shape: 'polygon', points: '0,20 10,0 45,0 55,20 55,30 45,45 10,45 0,25', color: '#778899' },
    { id: 'champawat', name: 'Champawat', x: 90, y: 25, width: 50, height: 40, shape: 'polygon', points: '0,20 8,0 42,0 50,20 50,25 42,40 8,40 0,25', color: '#B0C4DE' },
    { id: 'pauri', name: 'Pauri', x: 15, y: 35, width: 70, height: 60, shape: 'polygon', points: '0,30 20,0 50,0 70,30 70,45 50,60 20,60 0,35', color: '#FF69B4' },
    { id: 'tehri', name: 'Tehri', x: 30, y: 45, width: 65, height: 55, shape: 'polygon', points: '0,25 15,0 50,0 65,25 65,40 50,55 15,55 0,30', color: '#00CED1' },
    { id: 'uttarkashi', name: 'Uttarkashi', x: 55, y: 25, width: 60, height: 50, shape: 'polygon', points: '0,25 12,0 48,0 60,25 60,35 48,50 12,50 0,30', color: '#FF8C00' },
    { id: 'rudraprayag', name: 'Rudraprayag', x: 60, y: 35, width: 58, height: 48, shape: 'polygon', points: '0,24 10,0 48,0 58,24 58,32 48,48 10,48 0,28', color: '#9370DB' },
    { id: 'usnagar', name: 'U.S. Nagar', x: 50, y: 65, width: 75, height: 45, shape: 'polygon', points: '0,20 15,0 60,0 75,20 75,30 60,45 15,45 0,25', color: '#3CB371' },
    { id: 'champawat2', name: 'Champawat', x: 85, y: 32, width: 52, height: 38, shape: 'polygon', points: '0,19 8,0 44,0 52,19 52,24 44,38 8,38 0,24', color: '#FFB347' }
  ];

  const handleDistrictClick = (district) => {
    setSelectedDistrict(district);
  };

  const handleClose = () => {
    setSelectedDistrict(null);
  };

  return (
    <div className="map-3d-container">
      <div className="map-3d-header">
        <h1>🗺️ Uttarakhand 3D Map Experience</h1>
        <p>Click on any district to see amazing 3D flip effects!</p>
      </div>

      <div className="map-3d-viewport">
        {/* Uttarakhand Map Background */}
        <div className="uttarakhand-outline">
          <svg width="100%" height="100%" viewBox="0 0 100 100" className="map-svg">
            {/* Uttarakhand state outline */}
            <polygon 
              points="25,15 85,10 95,25 90,45 85,65 75,75 60,80 45,75 30,70 20,60 15,45 18,30 22,20"
              fill="rgba(255,255,255,0.1)"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="0.5"
            />
            
            {/* District shapes as polygons */}
            {districts.map((district) => (
              <g key={district.id}>
                <polygon
                  points={district.points}
                  fill={hoveredDistrict === district.id ? district.color : `${district.color}88`}
                  stroke={selectedDistrict?.id === district.id ? '#ffffff' : district.color}
                  strokeWidth={selectedDistrict?.id === district.id ? '1' : '0.5'}
                  className="district-shape"
                  onClick={() => handleDistrictClick(district)}
                  onMouseEnter={() => setHoveredDistrict(district.id)}
                  onMouseLeave={() => setHoveredDistrict(null)}
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    filter: selectedDistrict?.id === district.id ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' : 'none',
                    transform: selectedDistrict?.id === district.id ? 'translateZ(20px) scale(1.1)' : 'translateZ(0) scale(1)'
                  }}
                />
                {hoveredDistrict === district.id && (
                  <text
                    x={district.x + district.width / 2}
                    y={district.y + district.height / 2}
                    textAnchor="middle"
                    className="district-label"
                    fill="white"
                    fontSize="3"
                    fontWeight="bold"
                  >
                    {district.name}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* 3D District Cards */}
        <div className="map-3d-stage">
          {districts.map((district) => (
            <div
              key={district.id}
              className={`district-3d-card ${selectedDistrict?.id === district.id ? 'flipped' : ''} ${hoveredDistrict === district.id ? 'hovered' : ''}`}
              style={{
                left: `${district.x}%`,
                top: `${district.y}%`,
                width: `${district.width * 0.8}px`,
                height: `${district.height * 0.8}px`,
                '--card-color': district.color,
                transform: `translateZ(${selectedDistrict?.id === district.id ? '60px' : hoveredDistrict === district.id ? '20px' : '0px'}) ${selectedDistrict?.id === district.id ? 'rotateY(180deg) scale(1.2)' : 'rotateY(0deg) scale(1)'}`
              }}
              onClick={() => handleDistrictClick(district)}
              onMouseEnter={() => setHoveredDistrict(district.id)}
              onMouseLeave={() => setHoveredDistrict(null)}
            >
              <div className="card-inner">
                {/* Front Side */}
                <div className="card-front">
                  <div className="district-shape-3d">
                    <svg width="100%" height="100%" viewBox={`0 0 ${district.width} ${district.height}`}>
                      <polygon
                        points={district.points}
                        fill={district.color}
                        stroke="white"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div className="district-name">{district.name}</div>
                </div>
                
                {/* Back Side */}
                <div className="card-back">
                  <div className="district-info">
                    <h3>{district.name}</h3>
                    <div className="info-content">
                      <div className="info-item">
                        <span className="info-icon">🏔️</span>
                        <span>Himalayan Region</span>
                      </div>
                      <div className="info-item">
                        <span className="info-icon">🌲</span>
                        <span>Dense Forests</span>
                      </div>
                      <div className="info-item">
                        <span className="info-icon">🏛️</span>
                        <span>Ancient Temples</span>
                      </div>
                      <div className="info-item">
                        <span className="info-icon">🥾</span>
                        <span>Trekking Paradise</span>
                      </div>
                    </div>
                    <button className="explore-btn" onClick={(e) => { e.stopPropagation(); }}>
                      Explore More →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected District Detail Panel */}
        {selectedDistrict && (
          <div className="district-detail-panel">
            <div className="panel-header" style={{ background: `linear-gradient(135deg, ${selectedDistrict.color} 0%, ${selectedDistrict.color}dd 100%)` }}>
              <h2>{selectedDistrict.name} District</h2>
              <button className="close-panel-btn" onClick={handleClose}>×</button>
            </div>
            <div className="panel-content">
              <div className="district-hero">
                <div className="hero-image" style={{ backgroundColor: selectedDistrict.color }}>
                  <span className="hero-icon">🏔️</span>
                </div>
                <div className="hero-text">
                  <h3>Discover {selectedDistrict.name}</h3>
                  <p>Experience breathtaking beauty and spiritual essence of this magnificent Himalayan district.</p>
                </div>
              </div>
              
              <div className="district-features">
                <div className="feature-grid">
                  <div className="feature-card">
                    <div className="feature-icon">🌅</div>
                    <h4>Sunrise Points</h4>
                    <p>Witness spectacular Himalayan sunrises</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">🏕️</div>
                    <h4>Camping Sites</h4>
                    <p>Perfect spots for outdoor adventures</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">🎯</div>
                    <h4>Adventure Sports</h4>
                    <p>Thrilling activities for adrenaline junkies</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">🍃</div>
                    <h4>Nature Trails</h4>
                    <p>Scenic walking paths through forests</p>
                  </div>
                </div>
              </div>
              
              <div className="action-buttons">
                <button className="action-btn primary">
                  <span>📅 Plan Visit</span>
                </button>
                <button className="action-btn secondary">
                  <span>🗺️ View Map</span>
                </button>
                <button className="action-btn tertiary">
                  <span>📸 Gallery</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3D Controls */}
      <div className="map-3d-controls">
        <button className="control-btn" onClick={() => setSelectedDistrict(null)}>
          Reset View
        </button>
        <button className="control-btn" onClick={() => {
          const randomDistrict = districts[Math.floor(Math.random() * districts.length)];
          setSelectedDistrict(randomDistrict);
        }}>
          Random District
        </button>
      </div>
    </div>
  );
};

export default Map3D;
