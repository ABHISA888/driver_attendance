import React, { useState } from 'react';

function AdvancePanel({ driver, advances, onAddAdvance, onDeleteAdvance }) {
  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(formatDate(new Date()));
  const [note, setNote] = useState('');

  const driverAdvances = advances
    .filter(adv => adv.driverId === driver.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    onAddAdvance({
      driverId: driver.id,
      amount: parseFloat(amount),
      date,
      note: note.trim()
    });

    // Reset form
    setAmount('');
    setDate(formatDate(new Date()));
    setNote('');
    setShowForm(false);
  };

  const handleDelete = (advanceId) => {
    if (window.confirm('Are you sure you want to delete this advance?')) {
      onDeleteAdvance(advanceId);
    }
  };

  return (
    <div className="advance-panel" data-testid="advance-panel">
      <div className="panel-header">
        <h2>Advances for {driver.name}</h2>
        <button
          data-testid="add-advance-btn"
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Advance'}
        </button>
      </div>

      {showForm && (
        <form className="advance-form" onSubmit={handleSubmit} data-testid="advance-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="advance-amount">Amount (₹) *</label>
              <input
                id="advance-amount"
                data-testid="advance-amount-input"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="advance-date">Date *</label>
              <input
                id="advance-date"
                data-testid="advance-date-input"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                max={formatDate(new Date())}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="advance-note">Note</label>
            <input
              id="advance-note"
              data-testid="advance-note-input"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Optional note"
            />
          </div>

          <button 
            data-testid="submit-advance-btn"
            type="submit" 
            className="btn btn-success"
          >
            Add Advance
          </button>
        </form>
      )}

      <div className="advances-list">
        {driverAdvances.length === 0 ? (
          <p className="empty-state">No advances recorded</p>
        ) : (
          driverAdvances.map(advance => (
            <div key={advance.id} className="advance-item" data-testid="advance-item">
              <div className="advance-info">
                <div className="advance-amount">₹{advance.amount.toLocaleString()}</div>
                <div className="advance-date">{formatDisplayDate(advance.date)}</div>
                {advance.note && <div className="advance-note">{advance.note}</div>}
              </div>
              <button
                data-testid={`delete-advance-${advance.id}`}
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(advance.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default AdvancePanel;
