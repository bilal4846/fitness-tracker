// import ProtectedRoute from "./components/ProtectedRoute";
import { Routes,Route, BrowserRouter } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// import Workout from "./pages/Workout.jsx";
// import WorkoutStepper from "./pages/Workout.jsx";
// import MultiStepper from "./components/multiStepForm.jsx";
// import Progress from "./pages/Progress.jsx";
// import Dashboard from "./pages/Progress.jsx";
import ProgressPage from "./pages/Progress.jsx";
import WorkoutPage from "./pages/Workout.jsx";
import NutritionPage from "./pages/Nutrition.jsx";
import DashboardPage from "./pages/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminPanel from "./pages/Admin.jsx";
import Dashboard from "./admin/Dashboard.jsx";
import AdminUsers from "./admin/AdminUsers.jsx";
import AdminProtectedRoute from "./admin/AdminProtectedRoute.jsx";
import UserDetails from "./admin/UserDetails.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import CalorieCalculator from "./pages/CalorieCalculator.jsx";
import Feedback from "./admin/AdminFeedback.jsx";
import EditUser from "./admin/EditUser.jsx";

// import Nutrition from "./pages/Nutrition.jsx";


// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";

// import Nutrition from "./pages/Nutrition";
// import Progress from "./pages/Progress";
// import Navbar from "./components/Navbar";

function App(){

return(
    
 
   
<Routes>
  
  
<Route path="/register" element={<Register />} />    
<Route path="/login" element={<Login />} />
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
<Route path="/calorie-calculator" element={<CalorieCalculator />} />
 {/* <Route path="/form" element={<MultiStepper />} /> */}



        {/* 🔐 Protected Pages */}
 <Route path="/workout" element={
    <ProtectedRoute>
  <WorkoutPage />
  </ProtectedRoute>
  } />
 <Route path="/nutrition" element={
    <ProtectedRoute>
  <NutritionPage />
  </ProtectedRoute>
  } />
 <Route path="/progress" element={
    <ProtectedRoute>
  <ProgressPage />
  </ProtectedRoute>
  } />
 <Route path="/dashboard" element={
    <ProtectedRoute>
  <DashboardPage />
  </ProtectedRoute>
  } />
 <Route path="/profile" element={
    <ProtectedRoute>
  <Profile />
  </ProtectedRoute>
  } />
 {/* <Route path="/admin" element={
    <ProtectedRoute>
  <AdminPanel />
  </ProtectedRoute>
  } /> */}
   <Route path="/admin" element={<AdminProtectedRoute><Dashboard /></AdminProtectedRoute>} />
        <Route path="/admin/users" element={<AdminProtectedRoute><AdminUsers /></AdminProtectedRoute>} />
       <Route path="/admin/user-details" element={<AdminProtectedRoute><UserDetails /></AdminProtectedRoute>} />
       <Route path="/admin/feedback" element={<AdminProtectedRoute><Feedback /></AdminProtectedRoute>} />
     

       
  {/* <Route path="/register" element={<Register />} />
  <Route 
    path="/dashboard" 
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    } 
/>
 
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/progress" element={<Progress />} /> */}
</Routes>
 
)
  }
  export default App