import { createSlice } from '@reduxjs/toolkit';

const quiz = createSlice({
  name: 'quiz',
  initialState: {
    currentQuestionIndex: 0,
    questions: [
      {
        id: 1,
        question: "JavaScript-də dəyişən elan etmək üçün hansı açar sözdən istifadə olunur?",
        options: ["let", "var", "const", "Hamısı doğrudur"],
        correctAnswer: 3
      },
      {
        id: 2,
        question: "JavaScript-də massivdəki elementlərin sayını necə öyrənmək olar?",
        options: ["array.length", "array.size", "array.count", "array.items"],
        correctAnswer: 0
      },
      {
        id: 3,
        question: "JavaScript-də === operatoru nəyi yoxlayır?",
        options: ["Bərabərliyi", "Tip və dəyər bərabərliyini", "Yalnız tip uyğunluğunu", "Yalnız dəyər bərabərliyini"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "setTimeout funksiyası nə üçün istifadə olunur?",
        options: ["Asinxron kod icrası üçün", "Funksiyanı dayandırmaq üçün", "Dövr yaratmaq üçün", "DOM-u dəyişmək üçün"],
        correctAnswer: 0
      },
      {
        id: 5,
        question: "setTimeout funksiyası nə üçün istifadə olunur?",
        options: [
          "Asinxron kod icrası üçün",
          "Funksiyanı dayandırmaq üçün",
          "Dövr yaratmaq üçün",
          "DOM-u dəyişmək üçün"
        ],
        correctAnswer: 0
      },
      {
        id: 6,
        question: "JavaScript-də hansı metod massivə yeni element əlavə edir?",
        options: [
          "push()",
          "pop()",
          "shift()",
          "unshift()"
        ],
        correctAnswer: 0
      },
      {
        id: 7,
        question: "JavaScript-də '==' və '===' fərqi nədir?",
        options: [
          "Heç bir fərq yoxdur",
          "=== tip və dəyəri yoxlayır, == yalnız dəyəri yoxlayır",
          "== tip və dəyəri yoxlayır, === yalnız dəyəri yoxlayır",
          "İkisi də tipləri yoxlayır"
        ],
        correctAnswer: 1
      },
      {
        id: 8,
        question: "JavaScript-də 'const' ilə elan olunan dəyişənlərə nə vaxt dəyişiklik edilə bilər?",
        options: [
          "İstənilən vaxt",
          "Yalnız funksiyada",
          "Heç vaxt",
          "Yalnız obyektlərdə"
        ],
        correctAnswer: 2
      },
      {
        id: 9,
        question: "Array metodlarından hansısı yeni massiv qaytarır?",
        options: [
          "push()",
          "pop()",
          "map()",
          "splice()"
        ],
        correctAnswer: 2
      },
      {
        id: 10,
        question: "JavaScript-də 'undefined' nə zaman qaytarılır?",
        options: [
          "Dəyişənə dəyər təyin ediləndə",
          "Funksiya çağırılarkən parametr ötürülməyəndə",
          "Massivin son elementi silinəndə",
          "Obyekt yaradılarkən"
        ],
        correctAnswer: 1
      }
    ],
    answers: {},
    isQuizCompleted: false,  // Testin bitib-bitmədiyini izləmək
    timeOut: false, // Vaxt bitdiyini izləmək
  },
  reducers: {
    nextQuestion: (state) => {
      if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex += 1;
      }
    },
    previousQuestion: (state) => {
      if (state.currentQuestionIndex > 0) {
        state.currentQuestionIndex -= 1;
      }
    },
    selectAnswer: (state, action) => {
      if (!state.isQuizCompleted && !state.timeOut) {
        const { questionIndex, selectedOption } = action.payload;
        state.answers[questionIndex] = selectedOption; // Cavabı yenilə
      }
    },
    finishQuiz: (state) => {
      state.isQuizCompleted = true;  // Testi bitmiş kimi işarələmək
    },
    setTimeOut: (state) => {
      state.timeOut = true;  // Vaxtın bitdiyini işarələmək
    },
  },
});



export const { nextQuestion, previousQuestion, selectAnswer, finishQuiz, setTimeOut } = quiz.actions;

export default quiz.reducer;
