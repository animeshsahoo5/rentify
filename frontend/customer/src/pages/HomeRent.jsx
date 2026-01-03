// THIS IS FOR BASIC WITHOUT IMAGE UPLODE USING CLOUDINARY
// import axios from "axios";
// import React, { useState } from "react";

// export default function HomeRent() {
//   const [title, setTitle] = useState("");
//   const [address, setAddress] = useState("");
//   const [rent, setRent] = useState("");
//   const [description, setDescription] = useState("");
//   const [image, setImage] = useState(null); // for image file

//   async function onSubmit(e) {
//     e.preventDefault();
//     const requestData = {
//       title,
//       address,
//       rent,
//       description
//     }

//     try {
//       const response = await axios.post("http://localhost:1105/homeApi/createRequest",requestData,
//         {
//           headers:{
//             Authorization: `Bearer ${localStorage.getItem("authToken")}`
//           }
//         }
//       )
//       alert("Data Submitted successfully")
//     } catch (error) {
//       console.log(error);
      
//     }
//   }

//   return (
//     <section className="card">
//       <h2 className="heading text-xl">Create Post</h2>
//       <p className="subtle mb-4">Add a new rental listing (UI only)</p>

//       <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {/* Title */}
//         <div className="md:col-span-2">
//           <label className="block text-slate-800 text-sm mb-1">Title</label>
//           <input
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             className="input"
//             placeholder="2BHK near Cybercity"
//           />
//         </div>

//         {/* Rent */}
//         <div>
//           <label className="block text-slate-800 text-sm mb-1">Monthly Rent (₹)</label>
//           <input
//             value={rent}
//             onChange={(e) => setRent(e.target.value)}
//             type="number"
//             className="input"
//             placeholder="18000"
//           />
//         </div>

//         {/* Address */}
//         <div>
//           <label className="block text-slate-800 text-sm mb-1">Address</label>
//           <input
//             value={address}
//             onChange={(e) => setAddress(e.target.value)}
//             className="input"
//             placeholder="DLF Cybercity, Bhubaneswar"
//           />
//         </div>

//         {/* Description */}
//         <div className="md:col-span-2">
//           <label className="block text-slate-800 text-sm mb-1">Description</label>
//           <textarea
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             className="w-full min-h-[100px] rounded-xl bg-white border border-slate-300 text-slate-900 px-4 py-2 outline-none focus:ring-2 focus:ring-brand-400"
//             placeholder="Furnished, 24x7 security, parking..."
//           />
//         </div>

//         {/* Image Upload */}
//         <div className="md:col-span-2">
//           <label className="block text-slate-800 text-sm mb-1">Image</label>
//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => setImage(e.target.files[0])}
//             className="input"
//           />
//           {image && (
//             <div className="mt-2">
//               <p className="text-sm text-slate-600">Selected: {image.name}</p>
//               <img
//                 src={URL.createObjectURL(image)}
//                 alt="Preview"
//                 className="mt-2 max-h-40 rounded-lg border"
//               />
//             </div>
//           )}
//         </div>

//         {/* Submit */}
//         <div className="md:col-span-2">
//           <button className="btn-primary">Save</button>
//         </div>
//       </form>
//     </section>
//   );
// }

// THIS IS FOR IMAGE UPLODE USING CLOUDINARY

import axios from "axios";
import React, { useState } from "react";

export default function HomeRent() {
  const [title, setTitle] = useState("");
  const [address, setAddress] = useState("");
  const [rent, setRent] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null); // file object

  // Convert file → base64
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  async function onSubmit(e) {
    e.preventDefault();

    let imageBase64 = "";
    if (image) {
      imageBase64 = await toBase64(image);
      console.log("Base64 Image Preview (truncated):", imageBase64.substring(0, 100)); // just first 100 chars
    }

    const requestData = {
      title,
      address,
      rent,
      description,
      image: imageBase64, // send base64 string
    };

    console.log("Submitting Data to Backend:", requestData);

    try {
      const response = await axios.post(
        "http://localhost:1105/homeApi/createRequest",
        requestData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Server Response:", response.data);
      alert("Data Submitted successfully");
    } catch (error) {
      console.error("Error while submitting:", error);
    }
  }

  return (
    <section className="card">
  <h2 className="heading text-xl text-red-600" style={{ color: '#dc2626' }}>Owner Dashboard</h2>
      <p className="subtle mb-4">Add a new rental listing</p>

      <form
        onSubmit={onSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {/* Title */}
        <div className="md:col-span-2">
          <label className="block text-slate-800 text-sm mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input"
            placeholder="2BHK near Cybercity"
          />
        </div>

        {/* Rent */}
        <div>
          <label className="block text-slate-800 text-sm mb-1">
            Monthly Rent (₹)
          </label>
          <input
            value={rent}
            onChange={(e) => setRent(e.target.value)}
            type="number"
            className="input"
            placeholder="18000"
          />
        </div>

        {/* Address */}
        <div>
          <label className="block text-slate-800 text-sm mb-1">Address</label>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="input"
            placeholder="DLF Cybercity, Bhubaneswar"
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block text-slate-800 text-sm mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full min-h-[100px] rounded-xl bg-white border border-slate-300 text-slate-900 px-4 py-2 outline-none focus:ring-2 focus:ring-brand-400"
            placeholder="Furnished, 24x7 security, parking..."
          />
        </div>

        {/* Image Upload */}
        <div className="md:col-span-2">
          <label className="block text-slate-800 text-sm mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="input"
          />
          {image && (
            <div className="mt-2">
              <p className="text-sm text-slate-600">
                Selected: {image.name}
              </p>
              <img
                src={URL.createObjectURL(image)}
                alt="Preview"
                className="mt-2 max-h-40 rounded-lg border"
              />
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <button className="btn-primary">Save</button>
        </div>
      </form>
    </section>
  );
}