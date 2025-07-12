import { useState } from 'react';
import axios from 'axios';

const useImage = () => {
  const [imageUrl, setImageUrl] = useState('');

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);

    try {
      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
        formData
      );

      const url = res.data.secure_url;
      setImageUrl(url);
      return url;
    } catch (error) {
      console.error("Cloudinary upload failed:", error.response?.data || error);
      return null;
    }
  };

  const imageHandler = async (e) => {
    if (e.target.files?.[0]) {
      return await uploadImage(e.target.files[0]);
    }
  };

  return { imageUrl, imageHandler };
};

export default useImage;
