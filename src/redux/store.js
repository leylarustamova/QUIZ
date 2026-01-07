import { configureStore } from '@reduxjs/toolkit';
import studentReducer from './studentSlice';
import quizReducer from './quizSlice';
import quizTest from './quiz';

export const store = configureStore({
  reducer: {
    students: studentReducer,
    quizzes: quizReducer,
    quiz: quizTest,

  },
})

