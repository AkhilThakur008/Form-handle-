import React, { useState } from "react";

const App = () => {
  
  const [formData, setFormData] = useState({
    userName: '',
    image: '',
    role: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    setFormData({ userName: '', image: '', role: '', description: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="h-screen bg-black text-white flex items-center justify-center">
      <form onSubmit={handleSubmit} className="flex flex-wrap justify-center px-2 max-w-2xl">
        <input
          name="userName"
          value={formData.userName}
          onChange={handleChange}
          className="border-2 text-xl px-5 py-2 rounded m-2  w-[48%]"
          type="text"
          placeholder="Enter name"
        />
        <input
          name="image"
          value={formData.image}
          onChange={handleChange}
          className="border-2 text-xl px-5 py-2 rounded m-2  w-[48%]"
          type="text"
          placeholder="Image URL"
        />
        <input
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="border-2 text-xl px-5 py-2 rounded m-2  w-[48%]"
          type="text"
          placeholder="Role"
        />
        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border-2 text-xl px-5 py-2 rounded m-2  w-[48%]"
          type="text"
          placeholder="Description"
        />
        <button
          className="px-5 text-xl active:scale-95 py-2 rounded bg-emerald-500 m-2 w-[98%]"
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;