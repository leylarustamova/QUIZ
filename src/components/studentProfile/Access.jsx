import React from "react";
import "./studentProfile.scss";

import cppIcon from "./photos/Vector.png";
import typographyIcon from "./photos/vscode-icons_file-type-source.png";
import pythonIcon from "./photos/vscode-icons_file-type-cython.png";
import javascriptIcon from "./photos/javascript.png";
import uiIcon from "./photos/logos_figma.png";
import xdIcon from "./photos/devicon_xd.png";

import student1 from "./photos/Ellipse 42.png";
import student2 from "./photos/Ellipse 43.png";
import student3 from "./photos/Ellipse 44.png";
import student4 from "./photos/Ellipse 45.png";
import student5 from "./photos/Ellipse 46.png";

const tests = [
  { name: "C++ Test", color: "#E2C0EB", icon: cppIcon, progress: 25, progressColor: "#D12AFE",circleColor: "#E377FF4D" },
  { name: "Typography Test", color: "#A5C7F9", icon: typographyIcon, progress: 25, progressColor: "#356FCA",circleColor: "#778DFF4D" },
  { name: "Python Test", color: "#FCE0A5", icon: pythonIcon, progress: 25, progressColor: "#FFC805",circleColor: "#FBBB174D" },
  { name: "Java Script Test", color: "#FF8072", icon: javascriptIcon, progress: 25, progressColor: "#FE2A2A",circleColor: "#FF5C49" },
  { name: "UI Components", color: "#A5F9C7", icon: uiIcon, progress: 25, progressColor: "#25B423",circleColor: "#14F19766" },
  { name: "Xd Test", color: "#A5A5F9", icon: xdIcon, progress: 25, progressColor: "#0D4396",circleColor: "#2E7AF166" },
  { name: "Typography Test", color: "#BCD3F8", icon: typographyIcon, progress: 25, progressColor: "#235BB4",circleColor: "#778DFF4D" },
  { name: "Python Test", color: "#FCE0A5", icon: pythonIcon, progress: 25, progressColor: "#FFC805",circleColor: "#FBBB174D" },
  { name: "C++ Test", color: "#E2C0EB", icon: cppIcon, progress: 25, progressColor: "#D12AFE",circleColor: "#E377FF4D" },
];

const TestCard = ({ name, color, icon, progress, progressColor, circleColor }) => {
  return (
    <div className="test-card" style={{ backgroundColor: color }}>
      <div className="card-header">
        <div className="icon-container" style={{ backgroundColor: circleColor }}>
          <img src={icon} alt={`${name} icon`} className="test-icon" />
        </div>
        <h3>{name}</h3>
      </div>
      <div className="progress-bar">
        <span>Progress</span>
        <div className="progress-sections">
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className={`section ${index < progress / 25 ? 'filled' : ''}`}
              style={index < progress / 25 ? { backgroundColor: progressColor } : {}}
            ></div>
          ))}
        </div>
      </div>
      <div className="student-avatars">
        {[student1, student2, student3, student4, student5].map((student, index) => (
          <img key={index} src={student} alt={`Student ${index + 1}`} />
        ))}
      </div>
    </div>
  );
};


const Access = () => {
  return (
    <div className="test-grid">
      {tests.map((test, index) => (
        <TestCard key={index} {...test} />
      ))}
    </div>
  );
};

export default Access;