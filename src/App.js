import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Instructor from "./pages/Instructor";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateCourse from "./pages/CreateCourse";
import MyCourses from "./pages/MyCourses";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import AddLesson from "./pages/AddLesson";
import EditCourse from "./pages/EditCourse";
import Categories from "./pages/Categories";
import StudentMyCourses from "./pages/StudentMyCourses";
import StudentCourseDetails from "./pages/StudentCourseDetails";
import InstructorCourseDetails from "./pages/InstructorCourseDetails";
import AdminCourses from "./pages/AdminCourses";
import AdminUsers from "./pages/AdminUsers";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import CreateQuiz from "./pages/CreateQuiz";
import AddQuestion from "./pages/AddQuestion";
import StudentQuiz from "./pages/StudentQuiz";
import CreateAssignment from "./pages/CreateAssignment";
import AssignmentSubmissions from "./pages/AssignmentSubmissions";
import InstructorAssignments from "./pages/InstructorAssignments";
import LessonPreview from "./pages/LessonPreview";
import InstructorQuiz from "./pages/InstructorQuiz";
import ManageQuestions from "./pages/ManageQuestions";
import InstructorQuizResults from "./pages/InstructorQuizResults";

function App() {
  return (
    <BrowserRouter>
    <Navbar /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={[3]}><Dashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute allowedRoles={[1]}><Admin /></ProtectedRoute>} />
        <Route path="/instructor" element={<ProtectedRoute allowedRoles={[2]}><Instructor /></ProtectedRoute>} />
        <Route path="/create-course" element={<ProtectedRoute allowedRoles={[1,2]}><CreateCourse /></ProtectedRoute>}/>
        <Route path="/my-courses" element={<ProtectedRoute allowedRoles={[2]}> <MyCourses /> </ProtectedRoute> }/>

        <Route path="/courses" element={<ProtectedRoute allowedRoles={[3]}><Courses /></ProtectedRoute> }/>
        <Route path="/courses/:id" element={<ProtectedRoute allowedRoles={[3]}><CourseDetails /></ProtectedRoute> }/>
        <Route path="/add-lesson/:id" element={<ProtectedRoute allowedRoles={[2]}><AddLesson /></ProtectedRoute>}/>
        <Route path="/edit-course/:id" element={<ProtectedRoute allowedRoles={[1,2]}> <EditCourse/> </ProtectedRoute> }/>
        <Route path="/student-courses" element={ <ProtectedRoute allowedRoles={[3]}>  <StudentMyCourses /> </ProtectedRoute>  }/>
        <Route path="/categories" element={<ProtectedRoute allowedRoles={[1]}><Categories /></ProtectedRoute>}/>
        <Route path="/student-course/:id" element={<ProtectedRoute allowedRoles={[3]}> <StudentCourseDetails /> </ProtectedRoute> }/>
        <Route path="/instructor-course/:id" element={ <ProtectedRoute allowedRoles={[2]}> <InstructorCourseDetails /> </ProtectedRoute> }/>
        <Route path="/admin/courses" element={<AdminCourses />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/create-quiz" element={<CreateQuiz />} />
        <Route path="/add-question" element={<AddQuestion />} />
        <Route path="/quiz/:quizId" element={<StudentQuiz />} />
        <Route path="/create-assignment" element={<CreateAssignment />}/>
        <Route path="/assignment/:id/submissions" element={<AssignmentSubmissions />}/>
        <Route path="/instructor-assignments" element={<InstructorAssignments />}/>
        <Route path="/lesson-preview/:id" element={<LessonPreview />}/>
<Route path="/instructor/quizzes" element={<InstructorQuiz />} />
<Route path="/quiz/:quizId/questions/manage" element={<ManageQuestions />} />
<Route path="/quiz/:quizId/results" element={<InstructorQuizResults />}/>
</Routes>
    </BrowserRouter>
  );
}

export default App;