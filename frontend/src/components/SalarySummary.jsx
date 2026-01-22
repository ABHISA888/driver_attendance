import React, { useState } from 'react';
import { calculateMonthlySalary } from '../utils/salary';

function SalarySummary({ driver, advances }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const summary = calculateMonthlySalary(
    driver,
    advances,
    selectedDate.getFullYear(),
    selectedDate.getMonth()
  );

  const handleMonthChange = (offset) => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() + offset);
    setSelectedDate(newDate);
  };

  const monthYear = selectedDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  return (
    <div className="salary-summary" data-testid="salary-summary">
      <div className="summary-header">
        <h2>Salary Summary - {driver.name}</h2>
        <div className="month-selector">
          <button 
            data-testid="prev-month-btn"
            className="btn btn-sm" 
            onClick={() => handleMonthChange(-1)}
          >
            ← Prev
          </button>
          <span className="current-month" data-testid="current-month">{monthYear}</span>
          <button
            data-testid="next-month-btn"
            className="btn btn-sm"
            onClick={() => handleMonthChange(1)}
            disabled={selectedDate.getMonth() === new Date().getMonth() && 
                     selectedDate.getFullYear() === new Date().getFullYear()}
          >
            Next →
          </button>
        </div>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-label">Fixed Salary</div>
          <div className="card-value positive" data-testid="fixed-salary">₹{summary.fixedSalary.toLocaleString()}</div>
        </div>

        <div className="summary-card">
          <div className="card-label">Total Advances</div>
          <div className="card-value negative" data-testid="total-advances">- ₹{summary.totalAdvances.toLocaleString()}</div>
        </div>

        <div className="summary-card highlight">
          <div className="card-label">Net Salary</div>
          <div className="card-value" data-testid="net-salary">₹{summary.netSalary.toLocaleString()}</div>
        </div>
      </div>

      {summary.advancesList.length > 0 && (
        <div className="advances-breakdown">
          <h3>Advances This Month</h3>
          <div className="breakdown-list">
            {summary.advancesList.map(advance => (
              <div key={advance.id} className="breakdown-item" data-testid="salary-advance-item">
                <div className="breakdown-info">
                  <span className="breakdown-date">{formatDisplayDate(advance.date)}</span>
                  {advance.note && <span className="breakdown-note">{advance.note}</span>}
                </div>
                <span className="breakdown-amount">₹{advance.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function formatDisplayDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default SalarySummary;
