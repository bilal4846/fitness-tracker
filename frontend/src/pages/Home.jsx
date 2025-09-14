import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { DumbbellIcon } from '../components/icons/DumbbellIcon';
import { AppleIcon } from '../components/icons/AppleIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';
import 'bootstrap/dist/css/bootstrap.min.css';

// Particles configuration
const particlesOptions = {
  particles: {
    number: { value: 50, density: { enable: true, value_area: 800 } },
    color: { value: '#B3E5FC' },
    shape: { type: 'circle' },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    move: { enable: true, speed: 2, random: true, out_mode: 'out' },
    links: { enable: true, distance: 150, color: '#B3E5FC', opacity: 0.4, width: 1 },
  },
  interactivity: {
    events: { onhover: { enable: true, mode: 'repulse' } },
    modes: { repulse: { distance: 200, duration: 0.4 } },
  },
  retina_detect: true,
  background: { color: 'transparent' },
};

function Home() {
  const navigate = useNavigate();

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const scrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="position-relative min-vh-100"
      style={{
        background: 'linear-gradient(to bottom, #E3F2FD, #FFFFFF)',
        paddingTop: '64px',
        paddingBottom: '2rem',
        overflowX: 'hidden',
        fontFamily: '"Poppins", sans-serif',
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -10 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ position: 'relative', zIndex: 1 }}
      >
        {/* Cover Section (Hero) */}
        <Container className="py-5">
          <Row className="align-items-center justify-content-center">
            <Col xs={12} sm={6} className="text-center text-sm-start mb-4 mb-sm-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1
                  className="display-4 fw-bold"
                  style={{ color: '#0288D1', fontSize: '2rem' }}
                >
                  Track Your Fitness Journey with Ease
                </h1>
                <p
                  className="text-muted mb-4"
                  style={{ fontSize: '1.1rem', color: '#424242' }}
                >
                  Monitor your progress, workouts, and nutrition all in one place. Achieve your goals faster than ever.
                </p>
                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-sm-start">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => navigate('/login')}
                    className="shadow-sm"
                    style={{
                      backgroundColor: '#0288D1',
                      borderColor: '#0288D1',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      padding: '0.6rem 1.8rem',
                    }}
                    as={motion.button}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="outline-primary"
                    size="lg"
                    onClick={() => navigate('/calorie-calculator')}
                    className="shadow-sm"
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      padding: '0.6rem 1.8rem',
                    }}
                    as={motion.button}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                   Calorie Calculator
                  </Button>
                </div>
              </motion.div>
            </Col>
            <Col xs={12} sm={6} className="text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div
                  className="rounded-3 shadow"
                  style={{
                    backgroundColor: '#B3E5FC',
                    height: '250px',
                    width: '100%',
                    maxWidth: '450px',
                    margin: '0 auto',
                  }}
                >
                  <div className="h-100 d-flex align-items-center justify-content-center">
                    <span className="text-white fw-medium" style={{ fontSize: '1.2rem' }}>
                      Fitness Tracker Preview
                    </span>
                  </div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>

        {/* About Section */}
        <Container id="about" className="py-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2
              className="text-center fw-bold"
              style={{ color: '#0288D1', fontSize: '1.8rem' }}
            >
              Why Use Our Fitness Tracker?
            </h2>
            <p
              className="text-center text-muted mb-5"
              style={{ fontSize: '1rem', color: '#424242' }}
            >
              Our app helps you stay on top of your fitness goals with easy-to-use tools for tracking workouts, nutrition, and progress.
            </p>
            <Row>
              <Col xs={12} sm={4} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                    transition: { duration: 0.2 },
                  }}
                >
                  <Card
                    className="h-100 shadow-sm border-0"
                    style={{
                      minHeight: '250px',
                      padding: '1.5rem',
                      background: 'rgba(255, 255, 255, 0.8)',
                      backdropFilter: 'blur(5px)',
                      WebkitBackdropFilter: 'blur(5px)',
                    }}
                  >
                    <Card.Body className="text-center">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <DumbbellIcon style={{ color: '#0288D1', fontSize: '1rem' }} />
                        <Card.Title
                          style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}
                        >
                          Workout Logging
                        </Card.Title>
                      </div>
                      <Card.Text style={{ fontSize: '1rem', color: '#424242' }}>
                        Track your exercises, sets, and reps effortlessly.
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
              <Col xs={12} sm={4} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                    transition: { duration: 0.2 },
                  }}
                >
                  <Card
                    className="h-100 shadow-sm border-0"
                    style={{
                      minHeight: '250px',
                      padding: '1.5rem',
                      background: 'rgba(255, 255, 255, 0.8)',
                      backdropFilter: 'blur(5px)',
                      WebkitBackdropFilter: 'blur(5px)',
                    }}
                  >
                    <Card.Body className="text-center">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <AppleIcon style={{ color: '#0288D1', fontSize: '1rem' }} />
                        <Card.Title
                          style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}
                        >
                          Nutrition Tracking
                        </Card.Title>
                      </div>
                      <Card.Text style={{ fontSize: '1rem', color: '#424242' }}>
                        Log meals and monitor calories, protein, carbs, and fats.
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
              <Col xs={12} sm={4} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                    transition: { duration: 0.2 },
                  }}
                >
                  <Card
                    className="h-100 shadow-sm border-0"
                    style={{
                      minHeight: '250px',
                      padding: '1.5rem',
                      background: 'rgba(255, 255, 255, 0.8)',
                      backdropFilter: 'blur(5px)',
                      WebkitBackdropFilter: 'blur(5px)',
                    }}
                  >
                    <Card.Body className="text-center">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <ChartBarIcon style={{ color: '#0288D1', fontSize: '1rem' }} />
                        <Card.Title
                          style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}
                        >
                          Progress Monitoring
                        </Card.Title>
                      </div>
                      <Card.Text style={{ fontSize: '1rem', color: '#424242' }}>
                        Measure your weight, body fat, and body measurements over time.
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            </Row>
          </motion.div>
        </Container>

        {/* CTA Section */}
        <Container className="py-5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2
              className="fw-bold mb-4"
              style={{ color: '#0288D1', fontSize: '1.8rem' }}
            >
              Start Your Fitness Journey Today
            </h2>
            <p
              className="text-muted mb-4"
              style={{ fontSize: '1rem', color: '#424242' }}
            >
              Join now and take control of your fitness with our powerful tracking tools.
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/register')}
              className="shadow-sm"
              style={{
                backgroundColor: '#0288D1',
                borderColor: '#0288D1',
                fontSize: '0.9rem',
                fontWeight: '600',
                padding: '0.6rem 1.8rem',
              }}
              as={motion.button}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Register Now
            </Button>
          </motion.div>
        </Container>
      </motion.div>
    </div>
  );
}

export default Home;
// 9-sep-2025"



// import React from 'react';
// import { motion } from 'framer-motion';
// import { useNavigate } from 'react-router-dom';
// import Particles from 'react-particles';
// import { loadSlim } from 'tsparticles-slim';
// import { Container, Row, Col, Button, Card } from 'react-bootstrap';
// import { DumbbellIcon } from '../components/icons/DumbbellIcon';
// import { AppleIcon } from '../components/icons/AppleIcon';
// import { ChartBarIcon } from '../components/icons/ChartBarIcon';
// import 'bootstrap/dist/css/bootstrap.min.css';

// // Particles configuration
// const particlesOptions = {
//   particles: {
//     number: { value: 50, density: { enable: true, value_area: 800 } },
//     color: { value: '#B3E5FC' },
//     shape: { type: 'circle' },
//     opacity: { value: 0.5, random: true },
//     size: { value: 3, random: true },
//     move: { enable: true, speed: 2, random: true, out_mode: 'out' },
//     links: { enable: true, distance: 150, color: '#B3E5FC', opacity: 0.4, width: 1 },
//   },
//   interactivity: {
//     events: { onhover: { enable: true, mode: 'repulse' } },
//     modes: { repulse: { distance: 200, duration: 0.4 } },
//   },
//   retina_detect: true,
//   background: { color: 'transparent' },
// };

// function Home() {
//   const navigate = useNavigate();

//   const particlesInit = async (engine) => {
//     await loadSlim(engine);
//   };

//   const scrollToAbout = () => {
//     document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <div
//       className="position-relative min-vh-100"
//       style={{
//         background: 'linear-gradient(to bottom, #E3F2FD, #FFFFFF)',
//         paddingTop: '64px',
//         paddingBottom: '2rem',
//         overflowX: 'hidden',
//         fontFamily: '"Poppins", sans-serif',
//       }}
//     >
//       <link
//         href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
//         rel="stylesheet"
//       />

//       <Particles
//         id="tsparticles"
//         init={particlesInit}
//         options={particlesOptions}
//         style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -10 }}
//       />

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         style={{ position: 'relative', zIndex: 1 }}
//       >
//         {/* Cover Section (Hero) */}
//         {/* CHANGE 1: Changed py-5 to py-5 py-lg-6 for more padding on large screens */}
//         <Container className="py-5 py-lg-6">
//           <Row className="align-items-center justify-content-center">
//             <Col xs={12} sm={6} className="text-center text-sm-start mb-4 mb-sm-0">
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//               >
//                 {/* CHANGE 2: Increased fontSize for h1 and p for better proportion */}
//                 <h1
//                   className="display-4 fw-bold"
//                   style={{ color: '#0288D1', fontSize: '2.5rem' }} // Changed from 2rem to 2.5rem
//                 >
//                   Track Your Fitness Journey with Ease
//                 </h1>
//                 <p
//                   className="text-muted mb-4"
//                   style={{ fontSize: '1.2rem', color: '#424242' }} // Changed from 1.1rem to 1.2rem
//                 >
//                   Monitor your progress, workouts, and nutrition all in one place. Achieve your goals faster than ever.
//                 </p>
//                 <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-sm-start">
//                   <Button
//                     variant="primary"
//                     size="lg"
//                     onClick={() => navigate('/login')}
//                     className="shadow-sm"
//                     style={{
//                       backgroundColor: '#0288D1',
//                       borderColor: '#0288D1',
//                       fontSize: '0.9rem',
//                       fontWeight: '600',
//                       padding: '0.6rem 1.8rem',
//                     }}
//                     as={motion.button}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     Get Started
//                   </Button>
//                   <Button
//                     variant="outline-primary"
//                     size="lg"
//                     onClick={() => navigate('/calorie-calculator')}
//                     className="shadow-sm"
//                     style={{
//                       fontSize: '0.9rem',
//                       fontWeight: '600',
//                       padding: '0.6rem 1.8rem',
//                     }}
//                     as={motion.button}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     Calorie Calculator
//                   </Button>
//                 </div>
//               </motion.div>
//             </Col>
//             <Col xs={12} sm={6} className="text-center">
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.6, delay: 0.4 }}
//               >
//                 {/* CHANGE 3: Increased height from 250px to 350px (400px on lg screens) */}
//                 <div
//                   className="rounded-3 shadow"
//                   style={{
//                     backgroundColor: '#B3E5FC',
//                     height: '350px', // Changed from 250px
//                     width: '100%',
//                     maxWidth: '450px',
//                     margin: '0 auto',
//                     '@media (min-width: 992px)': { height: '400px' }, // Added for large screens
//                   }}
//                 >
//                   <div className="h-100 d-flex align-items-center justify-content-center">
//                     <span className="text-white fw-medium" style={{ fontSize: '1.2rem' }}>
//                       Fitness Tracker Preview
//                     </span>
//                   </div>
//                 </div>
//               </motion.div>
//             </Col>
//           </Row>
//         </Container>

//         {/* About Section */}
//         <Container id="about" className="py-5">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//           >
//             <h2
//               className="text-center fw-bold"
//               style={{ color: '#0288D1', fontSize: '1.8rem' }}
//             >
//               Why Use Our Fitness Tracker?
//             </h2>
//             <p
//               className="text-center text-muted mb-5"
//               style={{ fontSize: '1rem', color: '#424242' }}
//             >
//               Our app helps you stay on top of your fitness goals with easy-to-use tools for tracking workouts, nutrition, and progress.
//             </p>
//             <Row>
//               <Col xs={12} sm={4} className="mb-4">
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: 0.4 }}
//                   whileHover={{
//                     scale: 1.03,
//                     boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
//                     transition: { duration: 0.2 },
//                   }}
//                 >
//                   <Card
//                     className="h-100 shadow-sm border-0"
//                     style={{
//                       minHeight: '250px',
//                       padding: '1.5rem',
//                       background: 'rgba(255, 255, 255, 0.8)',
//                       backdropFilter: 'blur(5px)',
//                       WebkitBackdropFilter: 'blur(5px)',
//                     }}
//                   >
//                     <Card.Body className="text-center">
//                       <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
//                         <DumbbellIcon style={{ color: '#0288D1', fontSize: '1rem' }} />
//                         <Card.Title
//                           style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}
//                         >
//                           Workout Logging
//                         </Card.Title>
//                       </div>
//                       <Card.Text style={{ fontSize: '1rem', color: '#424242' }}>
//                         Track your exercises, sets, and reps effortlessly.
//                       </Card.Text>
//                     </Card.Body>
//                   </Card>
//                 </motion.div>
//               </Col>
//               <Col xs={12} sm={4} className="mb-4">
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: 0.6 }}
//                   whileHover={{
//                     scale: 1.03,
//                     boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
//                     transition: { duration: 0.2 },
//                   }}
//                 >
//                   <Card
//                     className="h-100 shadow-sm border-0"
//                     style={{
//                       minHeight: '250px',
//                       padding: '1.5rem',
//                       background: 'rgba(255, 255, 255, 0.8)',
//                       backdropFilter: 'blur(5px)',
//                       WebkitBackdropFilter: 'blur(5px)',
//                     }}
//                   >
//                     <Card.Body className="text-center">
//                       <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
//                         <AppleIcon style={{ color: '#0288D1', fontSize: '1rem' }} />
//                         <Card.Title
//                           style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}
//                         >
//                           Nutrition Tracking
//                         </Card.Title>
//                       </div>
//                       <Card.Text style={{ fontSize: '1rem', color: '#424242' }}>
//                         Log meals and monitor calories, protein, carbs, and fats.
//                       </Card.Text>
//                     </Card.Body>
//                   </Card>
//                 </motion.div>
//               </Col>
//               <Col xs={12} sm={4} className="mb-4">
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: 0.8 }}
//                   whileHover={{
//                     scale: 1.03,
//                     boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
//                     transition: { duration: 0.2 },
//                   }}
//                 >
//                   <Card
//                     className="h-100 shadow-sm border-0"
//                     style={{
//                       minHeight: '250px',
//                       padding: '1.5rem',
//                       background: 'rgba(255, 255, 255, 0.8)',
//                       backdropFilter: 'blur(5px)',
//                       WebkitBackdropFilter: 'blur(5px)',
//                     }}
//                   >
//                     <Card.Body className="text-center">
//                       <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
//                         <ChartBarIcon style={{ color: '#0288D1', fontSize: '1rem' }} />
//                         <Card.Title
//                           style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}
//                         >
//                           Progress Monitoring
//                         </Card.Title>
//                       </div>
//                       <Card.Text style={{ fontSize: '1rem', color: '#424242' }}>
//                         Measure your weight, body fat, and body measurements over time.
//                       </Card.Text>
//                     </Card.Body>
//                   </Card>
//                 </motion.div>
//               </Col>
//             </Row>
//           </motion.div>
//         </Container>

//         {/* CTA Section */}
//         <Container className="py-5 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//           >
//             <h2
//               className="fw-bold mb-4"
//               style={{ color: '#0288D1', fontSize: '1.8rem' }}
//             >
//               Start Your Fitness Journey Today
//             </h2>
//             <p
//               className="text-muted mb-4"
//               style={{ fontSize: '1rem', color: '#424242' }}
//             >
//               Join now and take control of your fitness with our powerful tracking tools.
//             </p>
//             <Button
//               variant="primary"
//               size="lg"
//               onClick={() => navigate('/register')}
//               className="shadow-sm"
//               style={{
//                 backgroundColor: '#0288D1',
//                 borderColor: '#0288D1',
//                 fontSize: '0.9rem',
//                 fontWeight: '600',
//                 padding: '0.6rem 1.8rem',
//               }}
//               as={motion.button}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               Register Now
//             </Button>
//           </motion.div>
//         </Container>
//       </motion.div>
//     </div>
//   );
// }

// export default Home;