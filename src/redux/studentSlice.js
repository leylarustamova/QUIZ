import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  students: [
    {
      id: 1,
      name: "Ramil Hasanov",
      email: "ramil1992@list.ru",
      tel: "+994993030032",
      score: 62,
      submitted: "12/07/24 12:29 PM",
      grade: "Good",
      status: "Pass",
      avatar: "https://ozgunresimler.com/wp-content/uploads/2020/04/16_youtube-profil-resimleri-kopya.jpg",
    },
    {
      id: 2,
      name: "Orxan Allahyarov",
      email: "orxanallahyarov@gmail.com",
      tel: "+994993030032",
      score: 100,
      submitted: "12/07/24 12:29 PM",
      grade: "Excellent",
      status: "Pass",
      avatar: "",
    },
    {
      id: 3,
      name: "Iqbal Hasanov",
      email: "Iqbal1999@gmail.com",
      tel: "+994993030032",
      score: 24,
      submitted: "12/07/24 12:29 PM",
      grade: "Average",
      status: "Fall",
      avatar: "https://data.moonscdn.com/prompt/slices/1/watermarked/Tech-inspired-YouTube-profile-picture-in-sleek-design_SrD2c.png",
    },
    {
      id: 4,
      name: "Taleh Hasanov",
      email: "taleh32@mail.ru",
      tel: "+994993030032",
      score: 50,
      submitted: "15/01/24 12:29 PM",
      grade: "Poor",
      status: "Fall",
      avatar: "https://png.pngtree.com/thumb_back/fh260/background/20230610/pngtree-character-with-headphones-wearing-a-red-hood-on-his-face-image_2940218.jpg",
    },
  ],
  filteredStudents: [], 
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },
    search: (state, action) => {
      const query = action.payload.toLowerCase();
      if (query === "") {
        state.filteredStudents = state.students;  
      } else {
        state.filteredStudents = state.students.filter(student =>
          student.name.toLowerCase().includes(query)
        );
      }
    },
  },
});

export const { addStudent, search } = studentSlice.actions;
export default studentSlice.reducer;
