import { FaSpinner } from 'react-icons/fa';
import './LoadingPage.css'
import img1 from '../../assets/img/logo-fer-al.png'

const LoadingPage = () => {
  return (
    <div className="loading-container">
      <div className="loading-content">
        <img 
          src={img1} 
          alt="Logo" 
          className="loading-logo"
        />
        <div className="spinner-container">
          <FaSpinner className="spinner-icon" />
        </div>
        <div className="loading-text">FER-AL</div>
      </div>
    </div>
  );
};

export default LoadingPage;