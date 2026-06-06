import { useEffect, useState } from "react";
import API from "../services/api";

function Categories() {

  const [categories, setCategories] = useState([]);
  
  const [name, setName] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async (page = 1 ) => {
    try {

         const res = await API.get(`/categories?page=${page}`);


     setCategories(res.data);

   

    } catch (err) {
      console.log(err);
    }
  };

  const createCategory = async () => {
    try {

      await API.post("/categories", {
        name,
      });

      setName("");

      fetchCategories();

    } catch (err) {
      console.log(err);
      alert("Failed");
    }
  };

  const deleteCategory = async (id) => {
    try {

      await API.delete(`/categories/${id}`);

      fetchCategories();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Categories
        </h1>

        <div className="flex gap-2 mb-6">

          <input
            type="text"
            placeholder="Category Name"
            className="flex-1 border p-3 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button
            onClick={createCategory}
            className="bg-blue-500 text-white px-4 rounded"
          >
            Add
          </button>

        </div>
        
        {Array.isArray(categories) &&
        
        categories.map((category) => (

          <div
            key={category.id}
            className="flex justify-between items-center border p-3 mb-2 rounded"
          >

            <span>{category.name}</span>

            <button
              onClick={() => deleteCategory(category.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>

          </div>

        ))}

        
      </div>

    </div>
  );
}

export default Categories;