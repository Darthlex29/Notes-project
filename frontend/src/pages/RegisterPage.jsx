import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/AuthHooks";

function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { signUp, isAuthenticated, error: registerErrors } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/notes");
    }
  }, [isAuthenticated]);

  const onSubmit = handleSubmit(async (data) => {
    await signUp(data);
  });

  return (
    <div className="flex items-center justify-center h-screen bg-gray-800 min-h-screen">
      <div className="bg-zinc-900 text-white max-w-md w-full p-10 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">Register Page</h1>

        {registerErrors &&
          registerErrors.map((error, index) => (
            <div
              key={index}
              className="bg-red-500 p-2 text-white text-center my-2 rounded-md"
            >
              {error}
            </div>
          ))}

        <form onSubmit={onSubmit} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Username"
            {...register("username", { required: true })}
            className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md"
          />
          {errors.username && (
            <span className="text-red-500 text-sm">Username is required</span>
          )}

          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: true })}
            className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md"
          />
          {errors.email && (
            <span className="text-red-500 text-sm">Email is required</span>
          )}

          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
            className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md"
          />
          {errors.password && (
            <span className="text-red-500 text-sm">Password is required</span>
          )}

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-md my-2 hover:bg-blue-600"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
