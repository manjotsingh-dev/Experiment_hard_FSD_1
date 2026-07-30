// Experiment 1 - Hard
// Develop a multi-section academic dashboard with nested components
// (Header, Sidebar, StudentList, Footer), passing data through props and
// using conditional rendering to show/hide sections.
import { useState } from 'react';
import './App.css';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import StudentList from './components/StudentList.jsx';
import Attendance from './components/Attendance.jsx';
import Footer from './components/Footer.jsx';

const SECTIONS = [
  { key: 'students', label: 'Students', icon: '🎓' },
  { key: 'attendance', label: 'Attendance', icon: '📊' },
];

const STUDENTS = [
  { id: 1, name: 'Ananya Sharma', course: 'B.Tech CSE', semester: 5, cgpa: 8.7 },
  { id: 2, name: 'Rohan Mehta', course: 'B.Tech IT', semester: 5, cgpa: 7.4 },
  { id: 3, name: 'Priya Nair', course: 'B.Sc DS', semester: 3, cgpa: 9.1 },
  { id: 4, name: 'Karan Verma', course: 'BCA', semester: 5, cgpa: 6.9 },
];

const ATTENDANCE = [
  { subject: 'Full Stack Development II', percent: 88 },
  { subject: 'Operating Systems', percent: 72 },
  { subject: 'Computer Networks', percent: 91 },
];

function App() {
  // Which dashboard section is currently visible - drives conditional rendering
  const [activeSection, setActiveSection] = useState('students');

  return (
    <div className="dashboard">
      <Header collegeName="Chandigarh University" userName="Er. Tushar Sood" />

      <div className="body">
        <Sidebar
          sections={SECTIONS}
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />

        <main className="main">
          {/* Conditional rendering: only the active section's panel is shown */}
          {activeSection === 'students' && <StudentList students={STUDENTS} />}
          {activeSection === 'attendance' && <Attendance records={ATTENDANCE} />}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
