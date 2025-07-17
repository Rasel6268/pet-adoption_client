import axios from "axios";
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
import { useAuth } from "../../hooks/UseAuth";
import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { toast } from "react-toastify";
import { auth } from "../../firebaseConfig/firebaseConfig";
import UseAxios from "../../hooks/UseAxios";
import { useNavigate } from "react-router";

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [Image, setImage] = useState(null);
  const { userRegister } = useAuth();
  const googleProvider = new GoogleAuthProvider();
  const provider = new GithubAuthProvider();
  const navigate = useNavigate();
  const axiosInstance = UseAxios();

  const onSubmit = (data) => {
    
    const email = data.email;
    const password = data.password;
    const name = data.name;
    const userInfo = {
      name,
      email,
      role: "user",
      Image,
      created_at: new Date().toISOString(),
    };
    userRegister(email, password)
      .then((userCredential) => {
        updateProfile(userCredential.user, {
          displayName: name,
          photoURL: Image,
        }).then(() => {
          axiosInstance.post("/user_store", userInfo).then((result) => {
            navigate("/");
            toast.success("user Register successfull");
          });
        });
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };
  const handleGoogleLogin = () => {
 
  signInWithPopup(auth, googleProvider)
    .then((result) => {
      const user = result.user;
      const userInfo = {
        name: user.displayName,
        email: user.email,
        role: "user",
        created_at: new Date().toISOString()
      };
      return axiosInstance.post("/user_store", userInfo);
    })
    .then(() => {
      navigate("/");
      toast.success("Google login successful!");
    })
    .catch((error) => {
      toast.error(error.message);
    })
    
};
const handleGitHubLogin = () => {
 
    signInWithPopup(auth, provider).then((result) => {
      
      const user = result.user;
     
      const userInfo = {
        name: user.displayName,
        email: user.email,
        role: "user",
        created_at: new Date().toISOString()
      };
      console.log(userInfo)
      
      axiosInstance.post("/user_store", userInfo);
      
    }).then(()=>{
      navigate("/");
      toast.success('Register successfull')
    }).catch(err =>{
      toast.error(err.message)
      console.log(err)
    })
};

  const imageHandler = async (e) => {
    const image = e.target.files[0];
    const formData = new FormData();
    formData.append("image", image);
    const res = await axios.post(
      `https://api.imgbb.com/1/upload?expiration=600&key=${
        import.meta.env.VITE_IMAGE_SECRATEKEY
      }`,
      formData
    );

    setImage(res.data.data.url);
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
          <button
            className="btn btn-outline gap-2 cursor-pointer"
            onClick={handleGoogleLogin}
          >
            <FaGoogle className="text-lg" />
            Continue with Google
          </button>
          <button onClick={handleGitHubLogin} className="btn btn-outline gap-2">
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
              {...register("name", { required: true })}
            />
            {errors.name?.type === "required" && (
              <p className="label-text-alt text-error mt-1">Name is Require</p>
            )}
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Image</span>
            </label>
            <input
              type="file"
              className="input input-bordered w-full"
              required
              onChange={imageHandler}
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
              {...register("email", { required: true })}
            />
            {errors.email?.type === "required" && (
              <p className="label-text-alt text-error mt-1">Email is Require</p>
            )}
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
                {...register("password", { required: true, minLength: 6 })}
              />
              {errors.password?.type === "required" && (
                <p className="label-text-alt text-error mt-1">
                  password is Require
                </p>
              )}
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
