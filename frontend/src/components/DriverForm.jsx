import React, { useState, useEffect } from 'react';

function DriverForm({ driver, onSave, onCancel, onDelete }) {
  const [name, setName] = useState('');
  const [monthlySalary, setMonthlySalary] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (driver) {
      setName(driver.name || '');
      setMonthlySalary(driver.monthlySalary?.toString() || '');
      setPhone(driver.phone || '');
    }
  }, [driver]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !monthlySalary) {
      alert('Please fill in name and monthly salary');
      return;
    }

    const driverData = {
      name: name.trim(),
      monthlySalary: parseFloat(monthlySalary),
      phone: phone.trim()
    };

    onSave(driverData);
  };

  const handleDeleteClick = () => {
    if (window.confirm(`Are you sure you want to delete ${driver?.name}?`)) {
      onDelete();
    }
  };

  return (
    <div className="modal-overlay" data-testid="driver-form-modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{driver ? 'Edit Driver' : 'Add New Driver'}</h2>
          <button 
            data-testid="close-modal-btn"
            className="close-btn" 
            onClick={onCancel}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              id="name"
              data-testid="driver-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter driver name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="monthlySalary">Monthly Salary (₹) *</label>
            <input
              id="monthlySalary"
              data-testid="driver-salary-input"
              type="number"
              value={monthlySalary}
              onChange={(e) => setMonthlySalary(e.target.value)}
              placeholder="Enter monthly salary"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              data-testid="driver-phone-input"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
            />
          </div>

          <div className="form-actions">
            <button 
              data-testid="save-driver-btn"
              type="submit" 
              className="btn btn-primary"
            >
              {driver ? 'Update' : 'Add'} Driver
            </button>
            <button 
              data-testid="cancel-driver-btn"
              type="button" 
              className="btn btn-secondary" 
              onClick={onCancel}
            >
              Cancel
            </button>
            {driver && (
              <button
                data-testid="delete-driver-btn"
                type="button"
                className="btn btn-danger"
                onClick={handleDeleteClick}
              >
                Delete
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default DriverForm;
