import { useEffect, useState } from "react";
import api from "../utils/axios";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function CustomerListing() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCustomer, setEditingCustomer] = useState(null); // store customer being edited
  const [formData, setFormData] = useState({ customerName: "", companyName: "",mobile:"",emailId:"",noOfTrucks:"",area:"",siteLocation:"",status:"" }); // form data for editing

  const [error, setError] = useState(null);

  // useEffect(() => {
  //   api.get("/api/customers/")
  //     .then((res) => {
  //       console.log("Response:", res);
  //       if (!res.ok) {
  //         throw new Error("Network response was not ok");
  //       }
  //       return res.json();
  //     })
  //     .then((data) => {
  //       // data.content is the array
  //       setCustomers(data.content);
  //     })
  //     .catch((err) => {
  //       console.error("Fetch error:", err);
  //       setError(err.message || "Error fetching data");
  //     })
  //     .finally(() => {
  //       setLoading(false);
  //     });
  // }, []);
  useEffect(() => {
    api
      .get("/api/customers")
      .then((res) => console.log(res) || setCustomers(res.data.content))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-6 text-center">Loading Customers...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-red-500">Error: {error}</div>;
  }

  const handleEdit = (customer) => {
    console.log("Editing customer:", customer);
    setEditingCustomer(customer);
    setFormData({ customerName: customer.customerName, companyName: customer.companyName,mobile:customer.mobile,emailId:customer.emailId,noOfTrucks:customer.noOfTrucks,area:customer.area,siteLocation:customer.siteLocation,status:customer.status });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    fetch(`http://localhost:8080/api/customers/${editingCustomer.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((updatedCustomer) => {
        setCustomers(
          customers.map((c) =>
            c.id === updatedCustomer.id ? updatedCustomer : c
          )
        );
        setEditingCustomer(null); // close modal
      })
      .catch((err) => console.error(err));
  };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">
        Customer Details
      </h1>
      <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 border-b text-left">ID</th>
              <th className="py-3 px-4 border-b text-left">CUSTOMER NAME</th>
              <th className="py-3 px-4 border-b text-left">COMPANY NAME</th>
              <th className="py-3 px-4 border-b text-left">MOBILE</th>
              <th className="py-3 px-4 border-b text-left">EMAIL</th>
              <th className="py-3 px-4 border-b text-left">NO.Of TRUCKS</th>
              <th className="py-3 px-4 border-b text-left">AREA</th>
              <th className="py-3 px-4 border-b text-left">SITE</th>
              <th className="py-3 px-4 border-b text-left">STATUS</th>
              <th className="py-3 px-4 border-b text-left">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, index) => (
              <tr key={customer.id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{index + 1}</td>
                <td className="py-2 px-4 border-b">{customer.customerName}</td>
                <td className="py-2 px-4 border-b">{customer.companyName}</td>
                <td className="py-2 px-4 border-b">{customer.mobile}</td>
                <td className="py-2 px-4 border-b">{customer.emailId}</td>
                <td className="py-2 px-4 border-b">{customer.noOfTrucks}</td>
                <td className="py-2 px-4 border-b">{customer.area}</td>
                <td className="py-2 px-4 border-b">{customer.siteLocation}</td>
                <td className="py-2 px-4 border-b">{customer.status}</td>
                <td className="border border-gray-400 px-4 py-2 text-center">
                  <button
                    className="text-blue-500 hover:text-blue-700 mx-2"
                    onClick={() => handleEdit(customer.id)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="text-red-500 hover:text-red-700 mx-2"
                    onClick={() => handleDelete(customer.id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Edit Modal */}
        {editingCustomer && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
              <h3 className="text-lg font-bold mb-4">Edit Customer</h3>
              <form onSubmit={handleUpdate}>
                <div className="mb-4">
                  <label className="block font-medium mb-1">Customer Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    className="w-full border border-gray-400 p-2 rounded"
                  />
                </div>
                 <div className="mb-4">
                  <label className="block font-medium mb-1">Company Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="w-full border border-gray-400 p-2 rounded"
                  />
                </div>
                 <div className="mb-4">
                  <label className="block font-medium mb-1">Mobile</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="w-full border border-gray-400 p-2 rounded"
                  />
                </div>
                 <div className="mb-4">
                  <label className="block font-medium mb-1">Email</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.emailId}
                    onChange={handleInputChange}
                    className="w-full border border-gray-400 p-2 rounded"
                  />
                </div>
                <div className="mb-4">
                  <label className="block font-medium mb-1">No. of Trucks</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.noOfTrucks}
                    onChange={handleInputChange}
                    className="w-full border border-gray-400 p-2 rounded"
                  />
                </div>
                 <div className="mb-4">
                  <label className="block font-medium mb-1">Area</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.area}
                    onChange={handleInputChange}
                    className="w-full border border-gray-400 p-2 rounded"
                  />
                </div>
                 <div className="mb-4">
                  <label className="block font-medium mb-1">Site Location</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.siteLocation}
                    onChange={handleInputChange}
                    className="w-full border border-gray-400 p-2 rounded"
                  />
                </div>
                 <div className="mb-4">
                  <label className="block font-medium mb-1">Status</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full border border-gray-400 p-2 rounded"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingCustomer(null)}
                    className="px-4 py-2 bg-gray-400 text-white rounded"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
      {/* End of table container */}
    </div>
  );
}
