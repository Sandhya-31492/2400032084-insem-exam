import React, { useState, useEffect } from 'react';
import './StudentInfoCard.css'; // Import the CSS file

const StudentInfoCard = ({ student }) => {
  // State to track the screen width
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  // Function to update the state on screen resize
  const updateMedia = () => {
    setIsDesktop(window.innerWidth > 768);
  };

  // useEffect to set up and tear down the resize event listener
  useEffect(() => {
    // 1. Set up the event listener
    window.addEventListener('resize', updateMedia);
    
    // 2. Clean up the event listener when the component unmounts
    return () => window.removeEventListener('resize', updateMedia);
  }, []); // Empty dependency array means this runs once on mount and cleanup on unmount

  // The CSS class will change based on the screen size
  const layoutClass = isDesktop ? 'horizontal-layout' : 'vertical-layout';

  return (
    <div className={`student-info-card ${layoutClass}`}>
      <div className="info-item">
        <span className="label">Name:</span>
        <span className="value">{student.name}</span>
      </div>
      <div className="info-item">
        <span className="label">ID:</span>
        <span className="value">{student.id}</span>
      </div>
      <div className="info-item">
        <span className="label">Major:</span>
        <span className="value">{student.major}</span>
      </div>
      <div className="info-item">
        <span className="label">Email:</span>
        <span className="value">{student.email}</span>
      </div>
    </div>
  );
};

export default StudentInfoCard;