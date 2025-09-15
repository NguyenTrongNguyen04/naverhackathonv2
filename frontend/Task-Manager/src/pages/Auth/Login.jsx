import React, { useContext, useState, useEffect } from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/Input";
import PageTransition from "../../components/PageTransition";
import FadeIn from "../../components/FadeIn";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/userContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const {updateUser} = useContext(UserContext)
  const navigate = useNavigate();


  // Handle Login Form Submit
  const handleLogin = async (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setIsLoading(true);

    //Login API Call
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });

      const { token, role } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        updateUser(response.data);

        // Show success message briefly before redirect
        setError(null);
        setIsLoading(false);
        
        // Redirect based on role
        setTimeout(() => {
          if (role === "admin") {
            navigate("/admin/dashboard");
          } else {
            navigate("/user/dashboard");
          }
        }, 500);
      }
    } catch (error){
      setIsLoading(false);
      console.log("Login failed, setting error message");
      setError("You have entered the wrong password! Please check again.");
    }
    
    return false;
  };

  return (
    <AuthLayout>
      <PageTransition>
        <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
          <FadeIn delay={100}>
            <h3 className="text-xl font-semibold text-black dark:text-white">Welcome Back</h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 mt-[5px] mb-6">
              Please enter your details to log in
            </p>
          </FadeIn>

          <FadeIn delay={200}>
            <Input
              value={email}
              onChange={({ target }) => {
                setEmail(target.value);
              }}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleLogin(e); } }}
              label="Email Address"
              placeholder="NguyenVanA@example.com"
              type="text"
            />
          </FadeIn>

          <FadeIn delay={300}>
            <Input
              value={password}
              onChange={({ target }) => {
                setPassword(target.value);
              }}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleLogin(e); } }}
              label="Password"
              placeholder="Password must be at least 8 characters"
              type="password"
            />
          </FadeIn>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="h-4 w-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-2">
                    <p className="text-sm text-red-700 dark:text-red-300 font-medium">
                      {error}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setError(null)}
                  className="text-red-400 hover:text-red-600 ml-2"
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          <FadeIn delay={500}>
            <button 
              type="button" 
              onClick={handleLogin}
              className={`btn-primary hover-scale ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  LOGGING IN...
                </div>
              ) : (
                'LOGIN'
              )}
            </button>
          </FadeIn>

          <FadeIn delay={600}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-3 space-y-2 sm:space-y-0">
              <p className="text-[13px] text-slate-800 dark:text-slate-300">
                Don't have an account?{" "}
                <Link className="font-medium text-primary underline hover-glow" to="/signup">
                  SignUp
                </Link>
              </p>
              <button 
                type="button"
                className="text-[13px] text-primary hover:text-blue-600 dark:hover:text-blue-400 underline hover-glow"
                onClick={() => {
                  // TODO: Implement forgot password functionality
                  alert("Forgot password functionality will be implemented soon!");
                }}
              >
                Forgot Password?
              </button>
            </div>
          </FadeIn>
        </div>
      </PageTransition>
    </AuthLayout>
  );
};

export default Login;
