import React, { useState, useEffect } from 'react';

// Periodic table data structure
const elements = [
  { symbol: 'H', name: 'Hydrogen', atomicNumber: 1, atomicMass: 1.008, category: 'nonmetal', period: 1, group: 1 },
  { symbol: 'He', name: 'Helium', atomicNumber: 2, atomicMass: 4.003, category: 'noble gas', period: 1, group: 18 },
  { symbol: 'Li', name: 'Lithium', atomicNumber: 3, atomicMass: 6.941, category: 'alkali metal', period: 2, group: 1 },
  { symbol: 'Be', name: 'Beryllium', atomicNumber: 4, atomicMass: 9.012, category: 'alkaline earth metal', period: 2, group: 2 },
  { symbol: 'B', name: 'Boron', atomicNumber: 5, atomicMass: 10.811, category: 'metalloid', period: 2, group: 13 },
  { symbol: 'C', name: 'Carbon', atomicNumber: 6, atomicMass: 12.011, category: 'nonmetal', period: 2, group: 14 },
  { symbol: 'N', name: 'Nitrogen', atomicNumber: 7, atomicMass: 14.007, category: 'nonmetal', period: 2, group: 15 },
  { symbol: 'O', name: 'Oxygen', atomicNumber: 8, atomicMass: 15.999, category: 'nonmetal', period: 2, group: 16 },
  { symbol: 'F', name: 'Fluorine', atomicNumber: 9, atomicMass: 18.998, category: 'halogen', period: 2, group: 17 },
  { symbol: 'Ne', name: 'Neon', atomicNumber: 10, atomicMass: 20.180, category: 'noble gas', period: 2, group: 18 },
  // Add more elements as needed...
];

interface Element {
  symbol: string;
  name: string;
  atomicNumber: number;
  atomicMass: number;
  category: string;
  period: number;
  group: number;
}

interface ElementCardProps {
  element: Element;
  onClick: (element: Element) => void;
  isSelected?: boolean;
}

const ElementCard: React.FC<ElementCardProps> = ({ element, onClick, isSelected }) => {
  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'nonmetal': '#ff6b6b',
      'noble gas': '#4ecdc4',
      'alkali metal': '#45b7d1',
      'alkaline earth metal': '#96ceb4',
      'metalloid': '#feca57',
      'halogen': '#ff9ff3',
      'transition metal': '#54a0ff',
      'post-transition metal': '#5f27cd',
      'lanthanide': '#00d2d3',
      'actinide': '#ff9f43'
    };
    return colors[category] || '#ddd';
  };

  return (
    <div
      className={`element-card ${isSelected ? 'selected' : ''}`}
      style={{
        backgroundColor: getCategoryColor(element.category),
        border: isSelected ? '3px solid #333' : '1px solid #ccc',
        borderRadius: '8px',
        padding: '10px',
        margin: '2px',
        cursor: 'pointer',
        minHeight: '80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        boxShadow: isSelected ? '0 4px 8px rgba(0,0,0,0.3)' : '0 2px 4px rgba(0,0,0,0.1)',
        transform: isSelected ? 'scale(1.05)' : 'scale(1)'
      }}
      onClick={() => onClick(element)}
    >
      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{element.atomicNumber}</div>
      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>{element.symbol}</div>
      <div style={{ fontSize: '10px', color: '#555' }}>{element.name}</div>
      <div style={{ fontSize: '9px', color: '#666' }}>{element.atomicMass.toFixed(3)}</div>
    </div>
  );
};

interface BattleStatsProps {
  element: Element;
}

const BattleStats: React.FC<BattleStatsProps> = ({ element }) => {
  const calculateStats = (element: Element) => {
    return {
      attack: Math.floor(element.atomicNumber * 1.5 + element.atomicMass * 0.1),
      defense: Math.floor(element.period * 10 + element.group * 2),
      speed: Math.floor(100 - element.atomicMass * 0.5),
      hp: Math.floor(element.atomicNumber * 2 + element.period * 5)
    };
  };

  const stats = calculateStats(element);

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', margin: '10px 0' }}>
      <h3>Battle Stats for {element.name}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
        <div>Attack: {stats.attack}</div>
        <div>Defense: {stats.defense}</div>
        <div>Speed: {stats.speed}</div>
        <div>HP: {stats.hp}</div>
      </div>
      <div style={{ marginTop: '10px' }}>
        <strong>Type:</strong> {element.category}
      </div>
    </div>
  );
};

const ElementDexApp: React.FC = () => {
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const [battleMode, setBattleMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredElements, setFilteredElements] = useState(elements);

  useEffect(() => {
    const filtered = elements.filter(element =>
      element.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      element.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      element.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredElements(filtered);
  }, [searchTerm]);

  const handleElementClick = (element: Element) => {
    setSelectedElement(element);
  };

  const toggleBattleMode = () => {
    setBattleMode(!battleMode);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#333', fontSize: '2.5em', marginBottom: '10px' }}>ElementDex</h1>
        <p style={{ color: '#666', fontSize: '1.2em' }}>Pokédex-style Periodic Table Explorer</p>
        
        <div style={{ margin: '20px 0', display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search elements..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '10px',
              borderRadius: '20px',
              border: '2px solid #ddd',
              fontSize: '16px',
              minWidth: '300px'
            }}
          />
          <button
            onClick={toggleBattleMode}
            style={{
              padding: '10px 20px',
              borderRadius: '20px',
              border: 'none',
              backgroundColor: battleMode ? '#ff6b6b' : '#4ecdc4',
              color: 'white',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            {battleMode ? 'Exit Battle Mode' : 'Enter Battle Mode'}
          </button>
        </div>
      </header>

      <main style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <section style={{ flex: '2', minWidth: '300px' }}>
          <h2>Element Grid</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
            gap: '5px',
            backgroundColor: '#f0f0f0',
            padding: '20px',
            borderRadius: '10px'
          }}>
            {filteredElements.map((element) => (
              <ElementCard
                key={element.symbol}
                element={element}
                onClick={handleElementClick}
                isSelected={selectedElement?.symbol === element.symbol}
              />
            ))}
          </div>
        </section>

        <aside style={{ flex: '1', minWidth: '300px' }}>
          {selectedElement ? (
            <div style={{
              backgroundColor: '#fff',
              padding: '20px',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              border: '1px solid #ddd'
            }}>
              <h2 style={{ marginTop: '0', color: '#333' }}>
                {selectedElement.name} ({selectedElement.symbol})
              </h2>
              
              <div style={{ marginBottom: '15px' }}>
                <p><strong>Atomic Number:</strong> {selectedElement.atomicNumber}</p>
                <p><strong>Atomic Mass:</strong> {selectedElement.atomicMass}</p>
                <p><strong>Category:</strong> {selectedElement.category}</p>
                <p><strong>Period:</strong> {selectedElement.period}</p>
                <p><strong>Group:</strong> {selectedElement.group}</p>
              </div>

              {battleMode && <BattleStats element={selectedElement} />}
              
              <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e8f5e8',
                borderRadius: '8px',
                borderLeft: '4px solid #4caf50'
              }}>
                <h4 style={{ margin: '0 0 10px 0' }}>Did you know?</h4>
                <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.4' }}>
                  {selectedElement.name} is a {selectedElement.category} located in period {selectedElement.period} 
                  and group {selectedElement.group} of the periodic table. Its atomic mass is {selectedElement.atomicMass} amu.
                </p>
              </div>
            </div>
          ) : (
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '40px',
              borderRadius: '10px',
              textAlign: 'center',
              color: '#666'
            }}>
              <h3>Select an element to view details</h3>
              <p>Click on any element in the grid to see its information and properties.</p>
              {battleMode && <p><strong>Battle Mode is ON!</strong> View element battle stats.</p>}
            </div>
          )}
        </aside>
      </main>

      <footer style={{ marginTop: '40px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
        <p>ElementDex - Discover the elements like never before!</p>
        <p>Inspired by Pokédex design • Built with React & TypeScript</p>
      </footer>
    </div>
  );
};

export default ElementDexApp;
