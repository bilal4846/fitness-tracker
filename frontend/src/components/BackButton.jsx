import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <motion.button
      onClick={() => navigate('/')}
      className="btn p-0"
      style={{
        background: 'transparent',
        border: 'none',
        color: '#0288D1',
        fontSize: '1.2rem',
        position: 'absolute',
        top: '20px',
        left: '20px',
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <FaArrowLeft />
    </motion.button>
  );
};

export default BackButton;