import StudentInfoCard from './StudentInfoCard.jsx';
// Import global styles if needed, e.g., import './App.css'; 

function App() {
  const myStudentData = {
    name: 'S. K. Sandhya Sri',
    id: '2400032084',
    major: 'Computer Science',
    email: 'sandhya.sri@example.com'
  };

  return (
    <div className="App">
      <h1>Question 14: Responsive Student Info</h1>
      <p>Resize your browser window to see the layout change at 768px.</p>
      <StudentInfoCard student={myStudentData} />
    </div>
  );
}

export default App;