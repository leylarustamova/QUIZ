import { createSlice } from "@reduxjs/toolkit";
import { createSelector } from "reselect"; 

const initialState = {
  quizzes: {
    1: [
      {
        subject: "C++ test",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/ISO_C%2B%2B_Logo.svg/683px-ISO_C%2B%2B_Logo.svg.png",
        score: "60/100",
        status: "Completed",
        submitted: "13/02/24 12:29 PM",
      },
    ],
    2: [
      {
        subject: "C++ test",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/ISO_C%2B%2B_Logo.svg/683px-ISO_C%2B%2B_Logo.svg.png",
        score: "60/100",
        status: "Completed",
        submitted: "08/02/25 12:29 PM",
      },
      {
        subject: "JavaScript test",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/1200px-Unofficial_JavaScript_logo_2.svg.png",
        score: "72/100",
        status: "Completed",
        submitted: "01/02/25 12:29 PM",
      },
    ],
    3: [
      {
        subject: "C++ test",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/ISO_C%2B%2B_Logo.svg/683px-ISO_C%2B%2B_Logo.svg.png",
        score: "60/100",
        status: "Completed",
        submitted: "01/02/25 12:29 PM",
      },
      {
        subject: "JavaScript test",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/1200px-Unofficial_JavaScript_logo_2.svg.png",
        score: "72/100",
        status: "Completed",
        submitted: "15/01/25 12:29 PM",
      },
      {
        subject: "Python test",
        image:
          "https://i0.wp.com/junilearning.com/wp-content/uploads/2020/06/python-programming-language.webp?fit=800%2C800&ssl=1",
        score: "-/100",
        status: "Upcoming",
        submitted: "01/01/25 12:29 PM",
      },
      {
        subject: "Typograpy tester",
        image: "https://cdn-icons-png.flaticon.com/512/1205/1205526.png",
        score: "-/100",
        status: "Upcoming",
        submitted: "12/07/24 12:29 PM",
      },
      {
        subject: "UI Components",
        image:
          "https://cdn4.iconfinder.com/data/icons/logos-brands-in-colors/3000/figma-logo-512.png",
        score: "40/100",
        status: "Completed",
        submitted: "12/10/24 12:29 PM",
      },
    ],
  },
};

// **Tarix çevirmə funksiyası**
const parseDate = (dateStr) => {
  const [day, month, year] = dateStr.split(' ')[0].split('/');
  const time = dateStr.split(' ')[1];
  return new Date(`20${year}-${month}-${day}T${time.split(' ')[0]}:00`);
};

const quizSlice = createSlice({
  name: "quizzes",
  initialState,
  reducers: {
    addQuizResult: (state, action) => {
      const { studentId, quiz } = action.payload;
      if (!state.quizzes[studentId]) {
        state.quizzes[studentId] = [];
      }
      state.quizzes[studentId].push(quiz);
    },
  },
});

// **Selector to filter quizzes by date range for a specific user**
export const getFilteredQuizzes = createSelector(
  (state) => state.quizzes.quizzes, 
  (state, filterType, studentId) => ({ filterType, studentId }), 
  (quizzes, { filterType, studentId }) => {
    const now = new Date();
    let timeLimit;

    const cloneNow = new Date(now); 

    
    switch (filterType) {
      case 'last7days':
        cloneNow.setDate(cloneNow.getDate() - 7);
        timeLimit = cloneNow;
        break;
      case 'last15days':
        cloneNow.setDate(cloneNow.getDate() - 15);
        timeLimit = cloneNow;
        break;
      case 'lastMonth':
        cloneNow.setMonth(cloneNow.getMonth() - 1);
        timeLimit = cloneNow;
        break;
        case 'completed': {
          return quizzes[studentId].filter(quiz => quiz.status === "Completed");
        }
        case 'upcoming': {
          return quizzes[studentId].filter(quiz => quiz.status === "Upcoming");
        }
      case 'all':
        return quizzes[studentId] || []; 
      default:
        return []; 
    }

    // **Ensure quizzes[studentId] is not undefined**
    if (!quizzes[studentId]) {
      return []; // If no quizzes are found for the studentId, return an empty array
    }

    // **Only return filtered quizzes without creating a new reference**
    return quizzes[studentId].filter(quiz => {
      const quizDate = parseDate(quiz.submitted);
      return quizDate >= timeLimit; 
    });
  }
);

// **Selector to get total number of questions**
export const getTotalQuestions = createSelector(
  (state) => state.quizzes.quizzes, // State-dən quizzes objectini alırıq
  (quizzes) => {
    if (!quizzes) return 0;
    let totalQuestions = 0;
    for (const studentId in quizzes) {
      totalQuestions += quizzes[studentId].length;
    }
    return totalQuestions;
  }
);

export const { addQuizResult } = quizSlice.actions;

export default quizSlice.reducer;
