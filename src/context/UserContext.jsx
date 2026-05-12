import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {

  // 🔹 image state
  const [adminImage, setAdminImage] = useState(() => {
    return localStorage.getItem("admin_image");
  });

  // 🔹 update function
  const updateAdminImage = (image) => {
    if (image) {
      setAdminImage(image);
      localStorage.setItem("admin_image", image);
    } else {
      setAdminImage(null);
      localStorage.removeItem("admin_image");
    }
  };

  return (
    <UserContext.Provider value={{ adminImage, updateAdminImage }}>
      {children}
    </UserContext.Provider>
  );
};
