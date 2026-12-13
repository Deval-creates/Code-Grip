
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./Pages/Home";
import ItServices from "./components/ItServices"; 
import CourseDetail from "./Pages/CourseDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Layout />}>
          
          
          <Route index element={<Home />} />
          
          
          <Route path="/itservices" element={<ItServices />} />
          <Route path="course/:courseId" element={<CourseDetail />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}