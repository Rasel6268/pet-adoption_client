import { useState } from 'react';
import axios from 'axios';

const useImage = () => {
  const [imageUrl, setImageUrl] = useState('');

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);
    
    const res = await axios.post(
      `https://api.imgbb.com/1/upload?expiration=600&key=${import.meta.env.VITE_IMAGE_SECRATEKEY}`,
      formData
    );
    
    setImageUrl(res.data.data.url);
    return res.data.data.url;
  };

  const imageHandler = async (e) => {
    if (e.target.files?.[0]) {
      return await uploadImage(e.target.files[0]);
    }
  };

  return { imageUrl, imageHandler };
};

export default useImage;