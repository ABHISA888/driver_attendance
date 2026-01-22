import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Sidebar from './components/Sidebar';
import DriverForm from './components/DriverForm';
import CalendarView from './components/CalendarView';
import AdvancePanel from './components/AdvancePanel';
import SalarySummary from './components/SalarySummary';
import { loadState, saveState, exportToJSON, importFromJSON } from './utils/storage';
import { generateSampleData } from './data/sampleData';
import './App.css';

function App() {
  const [drivers, setDrivers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [advances, setAdvances] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [showDriverForm, setShowDriverForm] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);
  const [activeTab, setActiveTab] = useState('calendar');

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = loadState();
    if (savedState) {
      setDrivers(savedState.drivers || []);
      setAttendance(savedState.attendance || []);
      setAdvances(savedState.advances || []);
      if (savedState.drivers && savedState.drivers.length > 0) {
        setSelectedDriver(savedState.drivers[0]);
      }
    } else {
      // Load sample data if no saved state
      const sampleData = generateSampleData();
      setDrivers(sampleData.drivers);
      setAttendance(sampleData.attendance);
      setAdvances(sampleData.advances);
      setSelectedDriver(sampleData.drivers[0]);
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (drivers.length > 0 || attendance.length > 0 || advances.length > 0) {
      saveState({ drivers, attendance, advances });
    }
  }, [drivers, attendance, advances]);

  // Driver management
  const handleAddDriver = () => {
    setEditingDriver(null);
    setShowDriverForm(true);
  };

  const handleEditDriver = (driver) => {
    setEditingDriver(driver);
    setShowDriverForm(true);
  };

  const handleSaveDriver = (driverData) => {
    if (editingDriver) {
      // Update existing driver
      setDrivers(drivers.map(d => 
        d.id === editingDriver.id ? { ...editingDriver, ...driverData } : d
      ));
      if (selectedDriver?.id === editingDriver.id) {
        setSelectedDriver({ ...editingDriver, ...driverData });
      }
    } else {
      // Add new driver
      const newDriver = {
        id: uuidv4(),
        ...driverData
      };
      setDrivers([...drivers, newDriver]);
      if (!selectedDriver) {
        setSelectedDriver(newDriver);
      }
    }
    setShowDriverForm(false);
    setEditingDriver(null);
  };

  const handleDeleteDriver = () => {
    if (editingDriver) {
      // Remove driver and related data
      setDrivers(drivers.filter(d => d.id !== editingDriver.id));
      setAttendance(attendance.filter(a => a.driverId !== editingDriver.id));
      setAdvances(advances.filter(a => a.driverId !== editingDriver.id));
      
      if (selectedDriver?.id === editingDriver.id) {
        const remainingDrivers = drivers.filter(d => d.id !== editingDriver.id);
        setSelectedDriver(remainingDrivers[0] || null);
      }
      
      setShowDriverForm(false);
      setEditingDriver(null);
    }
  };

  const handleSelectDriver = (driver) => {
    setSelectedDriver(driver);
  };

  // Attendance management
  const handleToggleAttendance = (driverId, date) => {
    const existingIndex = attendance.findIndex(
      a => a.driverId === driverId && a.date === date
    );

    if (existingIndex >= 0) {
      // Remove attendance
      setAttendance(attendance.filter((_, i) => i !== existingIndex));
    } else {
      // Add attendance
      setAttendance([
        ...attendance,
        {
          id: uuidv4(),
          driverId,
          date,
          status: 'present'
        }
      ]);
    }
  };

  // Advance management
  const handleAddAdvance = (advanceData) => {
    setAdvances([
      ...advances,
      {
        id: uuidv4(),
        ...advanceData
      }
    ]);
  };

  const handleDeleteAdvance = (advanceId) => {
    setAdvances(advances.filter(a => a.id !== advanceId));
  };

  // Export/Import
  const handleExport = () => {
    const state = { drivers, attendance, advances };
    const jsonString = exportToJSON(state);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `driver-attendance-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const importedState = importFromJSON(event.target.result);
          if (importedState) {
            setDrivers(importedState.drivers || []);
            setAttendance(importedState.attendance || []);
            setAdvances(importedState.advances || []);
            if (importedState.drivers && importedState.drivers.length > 0) {
              setSelectedDriver(importedState.drivers[0]);
            }
            alert('Data imported successfully!');
          } else {
            alert('Error importing data. Please check the file format.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div className="app" data-testid="driver-attendance-app">
      <Sidebar
        drivers={drivers}
        selectedDriver={selectedDriver}
        onSelectDriver={handleSelectDriver}
        onAddDriver={handleAddDriver}
      />

      <div className="main-content">
        {!selectedDriver ? (
          <div className="empty-state-container">
            <h2>No Driver Selected</h2>
            <p>Please add a driver to get started</p>
            <button className="btn btn-primary" onClick={handleAddDriver}>
              Add Your First Driver
            </button>
          </div>
        ) : (
          <>
            <div className="content-header">
              <div className="driver-actions">
                <button
                  data-testid="edit-driver-btn"
                  className="btn btn-secondary"
                  onClick={() => handleEditDriver(selectedDriver)}
                >
                  Edit Driver
                </button>
                <button
                  data-testid="export-btn"
                  className="btn btn-secondary"
                  onClick={handleExport}
                >
                  Export Data
                </button>
                <button
                  data-testid="import-btn"
                  className="btn btn-secondary"
                  onClick={handleImport}
                >
                  Import Data
                </button>
              </div>
            </div>

            <div className="tabs">
              <button
                data-testid="calendar-tab"
                className={`tab ${activeTab === 'calendar' ? 'active' : ''}`}
                onClick={() => setActiveTab('calendar')}
              >
                Attendance
              </button>
              <button
                data-testid="advances-tab"
                className={`tab ${activeTab === 'advances' ? 'active' : ''}`}
                onClick={() => setActiveTab('advances')}
              >
                Advances
              </button>
              <button
                data-testid="salary-tab"
                className={`tab ${activeTab === 'salary' ? 'active' : ''}`}
                onClick={() => setActiveTab('salary')}
              >
                Salary
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'calendar' && (
                <CalendarView
                  driver={selectedDriver}
                  attendance={attendance}
                  onToggleAttendance={handleToggleAttendance}
                />
              )}
              {activeTab === 'advances' && (
                <AdvancePanel
                  driver={selectedDriver}
                  advances={advances}
                  onAddAdvance={handleAddAdvance}
                  onDeleteAdvance={handleDeleteAdvance}
                />
              )}
              {activeTab === 'salary' && (
                <SalarySummary
                  driver={selectedDriver}
                  advances={advances}
                />
              )}
            </div>
          </>
        )}
      </div>

      {showDriverForm && (
        <DriverForm
          driver={editingDriver}
          onSave={handleSaveDriver}
          onCancel={() => {
            setShowDriverForm(false);
            setEditingDriver(null);
          }}
          onDelete={handleDeleteDriver}
        />
      )}
    </div>
  );
}

export default App;
