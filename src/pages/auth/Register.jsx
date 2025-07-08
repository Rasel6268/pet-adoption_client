import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FaPaw,
  FaGoogle,
  FaGithub,
  FaUser,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";


const RegisterPage = () => {
    const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
  const [showPassword, setShowPassword] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  const onSubmit = data =>{
   const email = data.email
   const password = data.password

  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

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
        <h1 className="text-2xl font-bold text-center mb-6">Create Account</h1>

        {/* Social Register Buttons */}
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

        {/* Register Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Full Name</span>
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="input input-bordered w-full"
              {...register('name',{required:true})}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Image</span>
            </label>
            <input
              type="file"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              {...register('email',{required:true})}
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="input input-bordered w-full pr-10"
               {...register('password',{required:true,minLength:6})}
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className="form-control mt-2">
            <label className="label cursor-pointer gap-2 justify-start">
              <input
                type="checkbox"
                className="checkbox checkbox-sm"
                required
              />
              <span className="label-text">
                I agree to the{" "}
                <a href="/terms" className="link link-primary">
                  Terms & Conditions
                </a>
              </span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Create Account
          </button>
        </form>

        {/* Login link */}
        <div className="text-center mt-6">
          <span className="text-sm">Already have an account? </span>
          <a href="/login" className="link link-primary font-medium">
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
