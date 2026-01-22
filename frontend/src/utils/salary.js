/**
 * Calculate salary summary for a driver for a specific month
 * @param {Object} driver - Driver object with monthlySalary
 * @param {Array} advances - Array of advance objects
 * @param {number} year - Year (YYYY)
 * @param {number} month - Month (0-11, JavaScript Date format)
 * @returns {Object} - { fixedSalary, totalAdvances, netSalary, advancesList }
 */
export function calculateMonthlySalary(driver, advances, year, month) {
  const fixedSalary = driver.monthlySalary || 0;
  
  // Filter advances for the selected month
  const monthAdvances = advances.filter(advance => {
    const advanceDate = new Date(advance.date);
    return (
      advance.driverId === driver.id &&
      advanceDate.getFullYear() === year &&
      advanceDate.getMonth() === month
    );
  });

  const totalAdvances = monthAdvances.reduce((sum, adv) => sum + (adv.amount || 0), 0);
  const netSalary = fixedSalary - totalAdvances;

  return {
    fixedSalary,
    totalAdvances,
    netSalary,
    advancesList: monthAdvances
  };
}

/**
 * Count present days for a driver in a specific month
 * @param {string} driverId
 * @param {Array} attendance - Array of attendance objects
 * @param {number} year
 * @param {number} month
 * @returns {number}
 */
export function countPresentDays(driverId, attendance, year, month) {
  return attendance.filter(att => {
    const attDate = new Date(att.date);
    return (
      att.driverId === driverId &&
      att.status === 'present' &&
      attDate.getFullYear() === year &&
      attDate.getMonth() === month
    );
  }).length;
}

/**
 * Get list of present dates for a driver in a specific month
 * @param {string} driverId
 * @param {Array} attendance
 * @param {number} year
 * @param {number} month
 * @returns {Array} - Array of date strings (YYYY-MM-DD)
 */
export function getPresentDates(driverId, attendance, year, month) {
  return attendance
    .filter(att => {
      const attDate = new Date(att.date);
      return (
        att.driverId === driverId &&
        att.status === 'present' &&
        attDate.getFullYear() === year &&
        attDate.getMonth() === month
      );
    })
    .map(att => att.date)
    .sort();
}
