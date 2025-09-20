import { useState } from 'react';
import './LoginPage.css';
import img1 from '../../assets/img/logo-fer-al.png'

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email:', email, 'Password:', password);
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="login-header">
          <img 
            src={img1}
            alt="SoftHouse Logo" 
            className="login-logo"
          />

          <h1 className="title-login">FER - AL</h1>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              id="email"
              className="login-input"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              id="password"
              className="login-input"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Acessar
          </button>
        </form>

        <div className="login-footer">
          <p>SoftHouse Version 1.0</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;