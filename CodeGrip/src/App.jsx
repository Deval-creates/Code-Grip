
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./Pages/Home";
import ItServices from "./components/ItServices"; 
import CourseDetail from "./Pages/CourseDetail";
import Branches from "./Pages/Branches"; 
import Faculties from "./components/Faculties"
import Gallery from "./components/Gallery"
import Career from "./components/Career"
import Contact from "./components/Contact"
import EnrollmentForm from "./components/EnrollmentForm"
import Admission from "./Pages/Admission";
import StudentLogin from "./Pages/StudentLogin";
import ApplyOnline from "./Pages/ApplyOnline";
import About from "./Pages/About";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Layout />}>
          
          
          <Route index element={<Home />} />
          
          
          <Route path="/itservices" element={<ItServices />} />
          <Route path="course/:courseId" element={<CourseDetail />} />
          <Route path="branches/:branchId?" element={<Branches />} />
          <Route path="/faculty" element={<Faculties/>}/>
          <Route path="/gallery" element={<Gallery/>}/>
          <Route path="/career" element={<Career/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/enroll" element={<EnrollmentForm/>}/>
          <Route path="/admission" element={<Admission/>}/>
          <Route path="/student-login" element={<StudentLogin/>}/>
          <Route path="/apply-online" element={<ApplyOnline/>}/>
          <Route path="/about" element={<About/>}/>

          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}