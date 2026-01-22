import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { getPresentDates } from '../utils/salary';

function CalendarView({ driver, attendance, onToggleAttendance }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const presentDates = getPresentDates(
    driver.id,
    attendance,
    currentMonth.getFullYear(),
    currentMonth.getMonth()
  );

  const isDatePresent = (date) => {
    const dateStr = formatDate(date);
    return presentDates.includes(dateStr);
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    const dateStr = formatDate(date);
    onToggleAttendance(driver.id, dateStr);
  };

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      if (isDatePresent(date)) {
        return 'present-day';
      }
    }
    return null;
  };

  return (
    <div className="calendar-view" data-testid="calendar-view">
      <div className="calendar-header">
        <h2>Attendance for {driver.name}</h2>
        <p className="instruction">Click on a date to mark as Present</p>
      </div>

      <div className="calendar-container">
        <Calendar
          onChange={handleDateClick}
          value={selectedDate}
          onActiveStartDateChange={({ activeStartDate }) => setCurrentMonth(activeStartDate)}
          tileClassName={tileClassName}
          maxDate={new Date()}
        />
      </div>

      <div className="attendance-summary">
        <h3>Present Days in {formatMonthYear(currentMonth)}</h3>
        <p className="present-count" data-testid="present-count">
          Total: <strong>{presentDates.length} days</strong>
        </p>
        {presentDates.length > 0 && (
          <div className="present-dates-list">
            <h4>Dates:</h4>
            <div className="dates-grid">
              {presentDates.map(date => (
                <span key={date} className="date-chip" data-testid="present-date-chip">
                  {formatDisplayDate(date)}
                </span>
              ))}
            </div>
          </div>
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
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function formatMonthYear(date) {
  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}

export default CalendarView;
