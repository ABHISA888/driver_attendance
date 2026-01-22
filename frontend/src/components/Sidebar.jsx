import React from 'react';

function Sidebar({ drivers, selectedDriver, onSelectDriver, onAddDriver, isMobile }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 data-testid="app-title">Driver Attendance</h1>
        <button 
          data-testid="add-driver-btn"
          className="btn btn-primary" 
          onClick={onAddDriver}
        >
          + Add Driver
        </button>
      </div>
      
      <div className="driver-list">
        {drivers.length === 0 ? (
          <p className="empty-state">No drivers added yet</p>
        ) : (
          drivers.map(driver => (
            <div
              key={driver.id}
              data-testid={`driver-item-${driver.id}`}
              className={`driver-item ${selectedDriver?.id === driver.id ? 'active' : ''}`}
              onClick={() => onSelectDriver(driver)}
            >
              <div className="driver-info">
                <h3 data-testid={`driver-name-${driver.id}`}>{driver.name}</h3>
                <p className="driver-salary">₹{driver.monthlySalary?.toLocaleString()}/month</p>
                {driver.phone && <p className="driver-phone">{driver.phone}</p>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Sidebar;
