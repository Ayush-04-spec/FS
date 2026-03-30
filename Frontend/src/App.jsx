import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useRef, useEffect } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import VerifyOtp from "./Pages/VerifyOtp";
import Blogs from "./Pages/Blogs";
import BlogDetails from "./Pages/BlogDetailsPage";
import Courses from "./Pages/Courses";
import AdminDashboard from "./Pages/AdminDashboard";
import AdminStudents from "./Pages/AdminStudents";
import AdminStudentDetail from "./Pages/AdminStudentDetail";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminCourses from "./Pages/AdminCourses";
import AdminBlogsPage from "./Pages/AdminBlogsPage";
import AddBlogPage from "./Pages/AddBlogPage";
import UpdateBlogPage from "./Pages/UpdateBlogPage";
import ChatBotModal from "./Components/ChatBotModal";
import HeroAdmin from "./Pages/HeroAdmin";
import TeacherBlogs from "./Pages/TeacherBlogs";




const particles = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  left: `${Math.random() * 100}vw`,
  size: `${Math.random() * 2 + 2}px`,
  delay: `${Math.random() * 5}s`,
  duration: `${Math.random() * 10 + 10}s`,
}));

// Route observer for animations
function ScrollRevealObserver() {
  const location = useLocation();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    const applyObserver = () => {
      document.querySelectorAll('[data-animate]').forEach((el) => {
        observer.observe(el);
      });
    };

    // Re-apply when DOM might change after a route transition
    const timeout = setTimeout(applyObserver, 100);
    applyObserver();
    
    // Fallback polling for dynamic content like courses/blogs arriving after network fetch
    const interval = setInterval(applyObserver, 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
      observer.disconnect();
    };
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    
      <BrowserRouter>
      <ScrollRevealObserver />
      
      {/* Antigravity Particle Background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, overflow: 'hidden', pointerEvents: 'none' }}>
        {particles.map((p) => (
          <span
            key={p.id}
            style={{
              position: 'absolute',
              bottom: '-20px',
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: 'var(--accent-primary)',
              borderRadius: '50%',
              animation: `particle-rise ${p.duration} linear infinite`,
              animationDelay: p.delay,
              opacity: 0.6
            }}
          />
        ))}
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
        <div className="min-h-screen flex flex-col">
          <Navbar
            
          />

          <main className="flex-grow pt-18">
  <div>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      
      <Route path="/otp" element={<VerifyOtp />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blogs/:slug" element={<BlogDetails />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/AdminDashboard" element={<AdminDashboard />} />
      <Route path="/admin/students" element={<AdminStudents />} />
      <Route path="/admin/students/:id" element={<AdminStudentDetail />} />
      <Route path="/admin/course" element={<AdminCourses />} />
      <Route path="/admin/blogs" element={<AdminBlogsPage />} />
      <Route path="/admin/blogs/add" element={<AddBlogPage />} />
      <Route path="/admin/blogs/edit/:id" element={<UpdateBlogPage />} />
      <Route path="/myblogs" element={<TeacherBlogs/>}/>
      
      <Route path="/admin/hero" element={<HeroAdmin />} />
    </Routes>
  </div>
</main>

{/* CHATBOT GLOBAL */}
<ChatBotModal />

<Footer />
        </div>
        
      </BrowserRouter>
    
  );
}

export default App;
