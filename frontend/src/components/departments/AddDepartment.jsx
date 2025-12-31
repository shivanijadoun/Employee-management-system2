import React, { useState } from "react";

export default function AddDepartment() {
  const [department, setDepartment] = useState({
    dep_name: "",
    dep_desc: "",
  });

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Department Data:", department);

    try {
        const response = await axios.post('http://localhost:5000/api/departments', department,{
        headers: {
            "Authorization": `Bearer ${localStorage.getItem('token')}`
        }
        });

        if(response.data.success){
            navigate('/admin-dashboard/departments');
        }
      // API call will go here
      alert("Department added successfully!");
      setDepartment({ dep_name: "", dep_desc: "" });
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      } else {
        alert("Something went wrong");
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96">
      <h2 className="text-2xl font-bold mb-6">Add New Department</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="dep_name"
            className="text-sm font-medium text-gray-700"
          >
            Department Name
          </label>
          <input
            type="text"
            id="dep_name"
            value={department.dep_name}
            onChange={(e) =>
              setDepartment({ ...department, dep_name: e.target.value })
            }
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            required
          />
        </div>

        <div className="mt-3">
          <label
            htmlFor="dep_desc"
            className="block text-sm font-medium text-gray-700"
          >
            Department Description
          </label>
          <textarea
            id="dep_desc"
            rows="4"
            value={department.dep_desc}
            onChange={(e) =>
              setDepartment({ ...department, dep_desc: e.target.value })
            }
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            required
          ></textarea>
        </div>

        <div className="mt-6">
          <button
            type="submit"
            className="w-full bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
          >
            Add Department
          </button>
        </div>
      </form>
    </div>
  );
}
