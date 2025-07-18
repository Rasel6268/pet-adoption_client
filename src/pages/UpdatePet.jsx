import axios from "axios";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import UseAxiosSecure from "../hooks/UseAxiosSecure";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/UseAuth";
import useImage from "../hooks/useCloudinaryImage";
import { useLoaderData, useNavigate } from "react-router";
// import useImage from "../hooks/UseEmageApi";

const petCategories = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
  { value: "rabbit", label: "Rabbit" },
  { value: "bird", label: "Bird" },
  { value: "hamster", label: "Hamster" },
  { value: "reptile", label: "Reptile" },
  { value: "other", label: "Other" },
];

const UpdatePet = () => {
  
  const AxiosSecure = UseAxiosSecure()
  const {user} = useAuth()
  const {imageUrl:image, imageHandler} = useImage()
  const navigate = useNavigate()
  const {data :pet} = useLoaderData()
  console.log(pet)
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
  const petInfo = {
    ...data,
    image,
    update_by: user.email,
    update_at: new Date().toISOString()
  };

  AxiosSecure.put(`/update_pet/${pet._id}`, petInfo)
    .then(() => {
      navigate('/dashboard/mypet')
      toast.success('Pet updated successfully!');
    })
    .catch((err) => {
      toast.error(err.message);
    });
};
   useEffect(() => {
      if (pet) {
        reset({
          name: pet.name,
          age: pet.age,
          category: pet.category, 
          location: pet.location,
          shortDescription:pet.shortDescription,
          longDescription: pet.longDescription,
        });
      }
    }, [pet, reset]);
  console.log(image)
  

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-md"
    >
      <h2 className="text-2xl font-bold mb-6">Add a Pet for Adoption</h2>

      {/* Pet Image */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Pet Image
        </label>
        <input
          type="file"
          onChange={imageHandler}

          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 
            file:rounded file:border-0 file:text-sm file:font-semibold 
            file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
        />
        {errors.image && (
          <span className="text-red-500 text-sm">Pet image is required</span>
        )}
      </div>

      {/* Pet Name */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Pet Name
        </label>
        <input
          type="text"
          placeholder="Enter pet name"
          {...register("name", { required: true })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
        {errors.name && (
          <span className="text-red-500 text-sm">Pet name is required</span>
        )}
      </div>

      {/* Pet Age */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Pet Age (years)
        </label>
        <input
          type="number"
          placeholder="e.g., 3"
          {...register("age", { required: true, min: 0 })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
        {errors.age && (
          <span className="text-red-500 text-sm">Valid age is required</span>
        )}
      </div>

      {/* Pet Category */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Pet Category
        </label>
        <Controller
          name="category"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <Select
              {...field}
              options={petCategories}
              placeholder="Select category"
            />
          )}
        />
        {errors.category && (
          <span className="text-red-500 text-sm">Category is required</span>
        )}
      </div>

      {/* Pet Location */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Location
        </label>
        <input
          type="text"
          placeholder="e.g., San Diego, CA"
          {...register("location", { required: true })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
        {errors.location && (
          <span className="text-red-500 text-sm">Location is required</span>
        )}
      </div>

      {/* Short Description */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Short Description
        </label>
        <input
          type="text"
          placeholder="A small note from the pet owner"
          {...register("shortDescription", { required: true })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
        {errors.shortDescription && (
          <span className="text-red-500 text-sm">
            Short description is required
          </span>
        )}
      </div>

      {/* Long Description */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Long Description
        </label>
        <textarea
          rows={5}
          placeholder="Detailed info about the pet"
          {...register("longDescription", { required: true })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 resize-none"
        />
        {errors.longDescription && (
          <span className="text-red-500 text-sm">
            Long description is required
          </span>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-2 px-4 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md shadow-sm transition duration-200"
      >
        Update Pet for Adoption
      </button>
    </form>
  );
};

export default UpdatePet;
