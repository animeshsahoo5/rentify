import axios from "axios";
import React, { useEffect, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";

export default function ViewRent() {
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [loading, setLoading] = useState(false);

  // fetch data
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:1105/homeApi/getRequest");
        if (response.data.ok) {
          setItems(response.data.data);
        }
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, []);

  // open modal with item
  const handleEdit = (item) => {
    setCurrentItem({ ...item });
    setIsModalOpen(true);
  };

  // save edited item
  const handleSave = async () => {
    if (!currentItem) return;
    setLoading(true);
    try {
      const response = await axios.put(
        `http://localhost:1105/homeApi/editById/${currentItem._id || currentItem.id}`,
        currentItem
      );

      if (response.data.ok) {
        // update state
        const updatedItems = items.map((it) =>
          (it._id || it.id) === (currentItem._id || currentItem.id)
            ? response.data.data
            : it
        );
        setItems(updatedItems);
        setIsModalOpen(false);
      }
    } catch (error) {
      console.log("Edit error:", error);
    }
    setLoading(false);
  };

  return (
    <section className="card">
      <h2 className="heading text-xl">Your Posts</h2>
      <p className="subtle mb-4">Manage your rental listings</p>

      <div className="grid gap-3">
        {items.map((item) => (
          <div
            key={item._id || item.id}
            className="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 border border-slate-200"
          >
            <div className="text-slate-900">{item.title}</div>
            <div className="flex items-center gap-3">
              <div className="text-brand-700 font-semibold">₹{item.rent}</div>
              <FiEdit
                className="cursor-pointer text-blue-500 hover:text-blue-700"
                size={20}
                onClick={() => handleEdit(item)}
              />
              <FiTrash2 className="cursor-pointer text-red-500 hover:text-red-700" size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && currentItem && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Edit Home</h3>

            <input
              type="text"
              placeholder="Title"
              value={currentItem.title}
              onChange={(e) => setCurrentItem({ ...currentItem, title: e.target.value })}
              className="w-full border rounded px-3 py-2 mb-2"
            />

            <input
              type="text"
              placeholder="Address"
              value={currentItem.address}
              onChange={(e) => setCurrentItem({ ...currentItem, address: e.target.value })}
              className="w-full border rounded px-3 py-2 mb-2"
            />

            <input
              type="number"
              placeholder="Rent"
              value={currentItem.rent}
              onChange={(e) => setCurrentItem({ ...currentItem, rent: e.target.value })}
              className="w-full border rounded px-3 py-2 mb-2"
            />

            <textarea
              placeholder="Description"
              value={currentItem.description}
              onChange={(e) => setCurrentItem({ ...currentItem, description: e.target.value })}
              className="w-full border rounded px-3 py-2 mb-2"
            />

            <input
              type="text"
              placeholder="Image URL"
              value={currentItem.image}
              onChange={(e) => setCurrentItem({ ...currentItem, image: e.target.value })}
              className="w-full border rounded px-3 py-2 mb-2"
            />

            <div className="flex justify-end gap-3 mt-4">
              <button
                className="px-4 py-2 bg-gray-300 rounded"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded"
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}