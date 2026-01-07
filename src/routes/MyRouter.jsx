
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import ModeratorStudentPage from '../pages/ModeratorStudentPage';
import ModeratorStudentDetailPage from '../pages/ModeratorStudentDetailPage';
import StudentPage from '../pages/StudentPage';
import Access from '../components/studentProfile/Access';
import Certificate from '../components/studentProfile/Certificate';
import Result from '../components/studentProfile/Result';
import QuizPage from '../pages/QuizPage';
import QuizDetailPage from '../pages/QuizDetailPage';
import RegisterPage from '../pages/RegisterPage'

const MyRouter = () => {
  return (
    <Routes>

      <Route path="/loginPage" element={<LoginPage />} />
      <Route path="/" element={<LoginPage />} />
      
      <Route path="/moderator" element={<ModeratorStudentPage />} />
      <Route path="/moderatorDetail/:id" element={<ModeratorStudentDetailPage />} />
      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/quizDetail" element={<QuizDetailPage />} />
      

        <Route path='registerPage' element={<RegisterPage/>}/>
      <Route path="/studentPage" element={<StudentPage />}>
      <Route path="past-quizzes" element={<Result />} />
        <Route path="accessed-quizzes" element={<Access />} />
        <Route path="certificates" element={<Certificate />} />
       
      </Route>
    </Routes>
  );
};


export default MyRouter;
