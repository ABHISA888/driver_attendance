import { v4 as uuidv4 } from 'uuid';

/**
 * Generate sample data for testing
 */
export function generateSampleData() {
  const drivers = [
    {
      id: uuidv4(),
      name: 'Rajesh Kumar',
      monthlySalary: 25000,
      phone: '9876543210'
    },
    {
      id: uuidv4(),
      name: 'Amit Singh',
      monthlySalary: 28000,
      phone: '9876543211'
    },
    {
      id: uuidv4(),
      name: 'Suresh Sharma',
      monthlySalary: 23000,
      phone: '9876543212'
    },
    {
      id: uuidv4(),
      name: 'Vijay Patel',
      monthlySalary: 26000,
      phone: '9876543213'
    }
  ];

  // Generate sample attendance for current and previous month
  const attendance = [];
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  drivers.forEach(driver => {
    // Add some present days in current month (random 15-20 days)
    const presentDays = 15 + Math.floor(Math.random() * 6);
    for (let i = 0; i < presentDays; i++) {
      const day = i + 1;
      const date = new Date(currentYear, currentMonth, day);
      if (date <= now) {
        attendance.push({
          id: uuidv4(),
          driverId: driver.id,
          date: formatDate(date),
          status: 'present'
        });
      }
    }
  });

  // Generate sample advances
  const advances = [];
  drivers.forEach((driver, index) => {
    // Add 2-3 advances per driver in current month
    const advanceCount = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < advanceCount; i++) {
      const day = 5 + (i * 7);
      const date = new Date(currentYear, currentMonth, day);
      if (date <= now) {
        advances.push({
          id: uuidv4(),
          driverId: driver.id,
          date: formatDate(date),
          amount: 1000 + (index * 500) + (i * 200),
          note: `Advance payment ${i + 1}`
        });
      }
    }
  });

  return { drivers, attendance, advances };
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
