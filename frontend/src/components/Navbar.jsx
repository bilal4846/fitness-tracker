// import React, { useEffect, useState } from 'react';
// import { Container, Nav, Navbar as BootstrapNavbar, Button } from 'react-bootstrap';
// import { useNavigate, useLocation } from 'react-router-dom';

// const DumbbellIcon = (props) => (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
//     <path d="M21.58,10.42,13.58,2.42a2,2,0,0,0-2.83,0L2.42,10.75a2,2,0,0,0,0,2.83l8,8a2,2,0,0,0,2.83,0l8.33-8.33a2,2,0,0,0-.25-2.83ZM12,18.59,4.41,11,12,3.41,19.59,11Z" />
//     <path d="M5.12,10,2,13.12V15a2,2,0,0,0,2,2H5.12l-1-1L5,15.12,6.12,14l-1-1,1-1L5,10.88,4,12l1-1Z" />
//     <path d="M18.88,14l3.12-3.12V9a2,2,0,0,0-2-2H18.88l1,1-1.12.88,1,1-1,1,1.12,1.12,1-1Z" />
//   </svg>
// );

// function Navbar() {
//   const navigate = useNavigate();
//   const location = useLocation(); // Get current URL
//   const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

//   // Hide navbar on login and register pages
//   const hideNavbar = ['/login', '/register'].includes(location.pathname);

//   useEffect(() => {
//     const handleAuthChange = () => setIsLoggedIn(!!localStorage.getItem('token'));
//     window.addEventListener('authChange', handleAuthChange);
//     window.addEventListener('storage', handleAuthChange);
//     return () => {
//       window.removeEventListener('authChange', handleAuthChange);
//       window.removeEventListener('storage', handleAuthChange);
//     };
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     window.dispatchEvent(new Event('authChange'));
//     navigate('/login');
//   };

//   // Conditionally render navbar
//   if (hideNavbar) {
//     return null;
//   }

//   return (
//     <>
//       <style>
//         {`
//           .navbar {
//             background-color: rgba(248, 249, 250, 0.8) !important; /* Semi-transparent background */
//             backdrop-filter: blur(10px); /* Glassy blur effect */
//             -webkit-backdrop-filter: blur(10px); /* For Safari support */
//           }
//           @media (max-width: 991px) {
//             .navbar-collapse {
//               position: absolute;
//               top: 70px; /* Match navbar height */
//               left: 0;
//               right: 0;
//               background-color: rgba(248, 249, 250, 0.8); /* Match navbar glassy effect */
//               backdrop-filter: blur(10px); /* Apply blur to collapse area */
//               -webkit-backdrop-filter: blur(10px); /* For Safari support */
//               z-index: 1000;
//               box-shadow: 0 2px 10px rgba(0,0,0,0.1);
//               max-height: calc(100vh - 70px); /* Prevent overflow beyond screen */
//               overflow-y: auto;
//               padding: 1rem;
//             }
//             .navbar-nav {
//               width: 100%;
//               flex-direction: column;
//               align-items: center; /* Center items */
//               justify-content: center;
//             }
//             .navbar-nav .nav-link {
//               width: 100%;
//               text-align: center; /* Center text */
//               margin: 0.2rem 0;
//             }
//             .navbar-nav .btn {
//               width: auto; /* Keep button width as per large screen */
//               text-align: center;
//               margin: 0.2rem 0;
//               padding: 0.4rem 1.5rem; /* Match large screen padding */
//             }
//           }
//         `}
//       </style>
//       <BootstrapNavbar
//         bg="light"
//         expand="lg"
//         fixed="top"
//         style={{ height: '70px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
//         className="w-100"
//       >
//         <Container fluid style={{ padding: '0 1rem', maxWidth: '100%' }}>
//           <BootstrapNavbar.Brand
//             href="#home"
//             style={{
//               fontFamily: '"Poppins", sans-serif',
//               fontSize: '1.6rem',
//               color: '#0288D1',
//               fontWeight: '600',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '0.5rem',
//             }}
//           >
//             <DumbbellIcon style={{ width: '24px', height: '24px', color: '#0288D1' }} />
//             Fitness Tracker
//           </BootstrapNavbar.Brand>
//           <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
//           <BootstrapNavbar.Collapse id="basic-navbar-nav">
//             <Nav className="ms-auto" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
//               <Nav.Link
//                 onClick={() => navigate('/')}
//                 style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
//               >
//                 Home
//               </Nav.Link>
//               <Nav.Link
//                 onClick={() => navigate('/about')}
//                 style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
//               >
//                 About
//               </Nav.Link>
//               <Nav.Link
//                 onClick={() => navigate('/contact')}
//                 style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
//               >
//                 Contact
//               </Nav.Link>
//               {isLoggedIn ? (
//                 <>
//                   <Nav.Link
//                     onClick={() => navigate('/dashboard')}
//                     style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
//                   >
//                     Dashboard
//                   </Nav.Link>
//                   <Button
//                     onClick={handleLogout}
//                     style={{
//                       backgroundColor: '#00BFA6',
//                       borderColor: '#00BFA6',
//                       color: '#fff',
//                       fontWeight: '600',
//                       fontSize: '1rem',
//                       padding: '0.4rem 1rem',
//                       marginLeft: '0.8rem',
//                       marginRight: '0.3rem',
//                       borderRadius: '8px',
//                       transition: '0.3s',
//                     }}
//                     onMouseEnter={(e) => (e.target.style.backgroundColor = '#009688')}
//                     onMouseLeave={(e) => (e.target.style.backgroundColor = '#00BFA6')}
//                   >
//                     Logout
//                   </Button>
//                 </>
//               ) : (
//                 <>
//                   <Nav.Link
//                     onClick={() => navigate('/login')}
//                     style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
//                   >
//                     Login
//                   </Nav.Link>
//                   <Button
//                     onClick={() => navigate('/register')}
//                     style={{
//                       backgroundColor: '#0288D1',
//                       borderColor: '#0288D1',
//                       color: '#FFFFFF',
//                       fontWeight: '600',
//                       fontSize: '1rem',
//                       padding: '0.4rem 1.5rem',
//                       marginLeft: '0.8rem',
//                       marginRight: '0.3rem',
//                       borderRadius: '8px',
//                       transition: '0.3s',
//                     }}
//                     onMouseEnter={(e) => (e.target.style.backgroundColor = '#0277BD')}
//                     onMouseLeave={(e) => (e.target.style.backgroundColor = '#0288D1')}
//                   >
//                     Register
//                   </Button>
//                 </>
//               )}
//             </Nav>
//           </BootstrapNavbar.Collapse>
//         </Container>
//       </BootstrapNavbar>
//     </>
//   );
// }

// export default Navbar;
import React, { useEffect, useState } from 'react';
import { Container, Nav, Navbar as BootstrapNavbar, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

const DumbbellIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M21.58,10.42,13.58,2.42a2,2,0,0,0-2.83,0L2.42,10.75a2,2,0,0,0,0,2.83l8,8a2,2,0,0,0,2.83,0l8.33-8.33a2,2,0,0,0-.25-2.83ZM12,18.59,4.41,11,12,3.41,19.59,11Z" />
    <path d="M5.12,10,2,13.12V15a2,2,0,0,0,2,2H5.12l-1-1L5,15.12,6.12,14l-1-1,1-1L5,10.88,4,12l1-1Z" />
    <path d="M18.88,14l3.12-3.12V9a2,2,0,0,0-2-2H18.88l1,1-1.12.88,1,1-1,1,1.12,1.12,1-1Z" />
  </svg>
);

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  // Hide navbar on login, register, and admin routes
  const hideNavbar = ['/login', '/register'].includes(location.pathname) || location.pathname.startsWith('/admin');

  useEffect(() => {
    const handleAuthChange = () => setIsLoggedIn(!!localStorage.getItem('token'));
    window.addEventListener('authChange', handleAuthChange);
    window.addEventListener('storage', handleAuthChange);
    return () => {
      window.removeEventListener('authChange', handleAuthChange);
      window.removeEventListener('storage', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.dispatchEvent(new Event('authChange'));
    navigate('/login');
  };

  // Conditionally render navbar
  if (hideNavbar) {
    return null;
  }

  return (
    <>
      <style>
        {`
          .navbar {
            background-color: rgba(248, 249, 250, 0.8) !important;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
          }
          @media (max-width: 991px) {
            .navbar-collapse {
              position: absolute;
              top: 70px;
              left: 0;
              right: 0;
              background-color: rgba(248, 249, 250, 0.8);
              backdrop-filter: blur(10px);
              -webkit-backdrop-filter: blur(10px);
              z-index: 1000;
              box-shadow: 0 2px 10px rgba(0,0,0,0.1);
              max-height: calc(100vh - 70px);
              overflow-y: auto;
              padding: 1rem;
            }
            .navbar-nav {
              width: 100%;
              flex-direction: column;
              align-items: center;
              justify-content: center;
            }
            .navbar-nav .nav-link {
              width: 100%;
              text-align: center;
              margin: 0.2rem 0;
            }
            .navbar-nav .btn {
              width: auto;
              text-align: center;
              margin: 0.2rem 0;
              padding: 0.4rem 1.5rem;
            }
          }
        `}
      </style>
      <BootstrapNavbar
        bg="light"
        expand="lg"
        fixed="top"
        style={{ height: '70px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
        className="w-100"
      >
        <Container fluid style={{ padding: '0 1rem', maxWidth: '100%' }}>
          <BootstrapNavbar.Brand
            href="#home"
            style={{
              fontFamily: '"Poppins", sans-serif',
              fontSize: '1.6rem',
              color: '#0288D1',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <DumbbellIcon style={{ width: '24px', height: '24px', color: '#0288D1' }} />
            Fitness Tracker
          </BootstrapNavbar.Brand>
          <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
          <BootstrapNavbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
              <Nav.Link
                onClick={() => navigate('/')}
                style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
              >
                Home
              </Nav.Link>
              <Nav.Link
                onClick={() => navigate('/about')}
                style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
              >
                About
              </Nav.Link>
              <Nav.Link
                onClick={() => navigate('/contact')}
                style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
              >
                Contact
              </Nav.Link>
              {isLoggedIn ? (
                <>
                  <Nav.Link
                    onClick={() => navigate('/dashboard')}
                    style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
                  >
                    Dashboard
                  </Nav.Link>
                  <Button
                    onClick={handleLogout}
                    style={{
                      backgroundColor: '#00BFA6',
                      borderColor: '#00BFA6',
                      color: '#fff',
                      fontWeight: '600',
                      fontSize: '1rem',
                      padding: '0.4rem 1rem',
                      marginLeft: '0.8rem',
                      marginRight: '0.3rem',
                      borderRadius: '8px',
                      transition: '0.3s',
                    }}
                    onMouseEnter={(e) => (e.target.style.backgroundColor = '#009688')}
                    onMouseLeave={(e) => (e.target.style.backgroundColor = '#00BFA6')}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Nav.Link
                    onClick={() => navigate('/login')}
                    style={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', color: '#424242' }}
                  >
                    Login
                  </Nav.Link>
                  <Button
                    onClick={() => navigate('/register')}
                    style={{
                      backgroundColor: '#0288D1',
                      borderColor: '#0288D1',
                      color: '#FFFFFF',
                      fontWeight: '600',
                      fontSize: '1rem',
                      padding: '0.4rem 1.5rem',
                      marginLeft: '0.8rem',
                      marginRight: '0.3rem',
                      borderRadius: '8px',
                      transition: '0.3s',
                    }}
                    onMouseEnter={(e) => (e.target.style.backgroundColor = '#0277BD')}
                    onMouseLeave={(e) => (e.target.style.backgroundColor = '#0288D1')}
                  >
                    Register
                  </Button>
                </>
              )}
            </Nav>
          </BootstrapNavbar.Collapse>
        </Container>
      </BootstrapNavbar>
    </>
  );
}

export default Navbar;