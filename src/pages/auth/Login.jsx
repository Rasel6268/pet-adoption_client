import React from "react";
import { FaPaw, FaGoogle, FaGithub } from "react-icons/fa";

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center text-2xl font-bold">
            <FaPaw className="text-primary mr-2" />
            <span className="text-primary">Pawfect</span>
            <span className="text-secondary">Homes</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-center mb-6">Welcome Back!</h1>

        {/* Social Login Buttons */}
        <div className="flex flex-col gap-3 mb-6">
          <button className="btn btn-outline gap-2">
            <FaGoogle className="text-lg" />
            Continue with Google
          </button>
          <button className="btn btn-outline gap-2">
            <FaGithub className="text-lg" />
            Continue with GitHub
          </button>
        </div>

        {/* Divider */}
        <div className="divider mb-6">OR</div>

        {/* Login Form */}
        <form className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div className="flex justify-between items-center mt-2">
            <label className="label cursor-pointer gap-2">
              <input type="checkbox" className="checkbox checkbox-sm" />
              <span className="label-text">Remember me</span>
            </label>
            <a href="/forgot-password" className="text-sm link link-primary">
              Forgot password?
            </a>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-6">
            Login
          </button>
        </form>

        {/* Sign up link */}
        <div className="text-center mt-6">
          <span className="text-sm">Don't have an account? </span>
          <a href="/register" className="link link-primary font-medium">
            Sign up
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;