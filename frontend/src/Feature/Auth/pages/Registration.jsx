import React, { useState } from 'react';
import Groupinput from '../Components/Groupinput';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../Hook/userAuth';
import Loader from '../Components/Loader';
// import Groupinput from './Groupinput'; // Make sure this is imported properly

const Registration = () => {
  // State management for form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState(''); // camelCase convention

  // State management for validation errors
  const [errors, setErrors] = useState({});
   const navigate = useNavigate();

const { handlregistar, loading } = useAuth();
  

  // Client-side form validation logic
  const validateForm = () => {
    const newErrors = {};

    // Use separate 'if' conditions so all empty fields show errors at once
    if (!username) {
      newErrors.username = 'Username is required';
    }
    if (!email) {
      newErrors.email = 'Email is required';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();

    handleSubmit(username,password,email)

    

    if (validateForm()) {
      // Added username to console.log
      console.log('Logging in with:', { username, email, password, rememberMe });
      alert('Login submitted successfully!');
      // Integrate your authentication API / Firebase / Auth0 call here
    }
    navigate('/Faceexpression');
  };

   if (loading) {
      return <Loader />;
    }



  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Please enter your details to sign in</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Username Field */}
          <div className="form-group">
            <Groupinput
              label="Username"
              id="username"
              type="text" // 'username' is not a valid HTML type, changed to 'text'
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username" // Corrected placeholder
              className={errors.username ? 'input-error' : ''}
            />
            {errors.username && <span className="error-text">{errors.username}</span>}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <Groupinput
              label="Email Address"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <div className="password-wrapper">
              <Groupinput
                label="Password"
                id="password"
                type={showPassword ? 'text' : 'password'} // Corrected toggle logic
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="......."
                className={errors.password ? 'input-error' : ''}
              />
              <button type="button" className="toggle-btn" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
              Remember me
            </label>
            <Link to={'/login'} className="forgot-password">
              sing in
            </Link>
          </div>
          

          {/* Submit Button */}
          <button type="submit" className="submit-btn">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registration;
