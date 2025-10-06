import { useEffect, useState } from "react";
import api from "../utils/axios";

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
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
    api.get("/api/customers")
      .then(res => 
        console.log(res) ||
        setCustomers(res.data.content))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-6 text-center">Loading Customers...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-indigo-600">Customers</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-5 bg-slate-200">
        {customers.map((customer) => (
          <div
            key={customer.customerId}
            className="bg-white shadow-md rounded-lg p-5 flex flex-col items-center"
          >
            <img
              src={customer.image}
              // alt={`${customer.customerName}`}
              className="w-24 h-24 rounded-full object-cover border-2 border-indigo-500"
            />
            <h2 className="mt-4 text-lg font-semibold text-gray-800">
              {customer.companyName}
            </h2>
            <p className="text-sm text-gray-500">{customer.emailId}</p>

            <p className="text-sm text-gray-500">
              Number of Vechicles: {customer.noOfTrucks}
            </p>
            <p className="text-sm text-gray-500">{customer.mobile}</p>
            <p className="text-sm text-gray-500">
              {customer.area}, {customer.subArea}
            </p>
            <p className="text-sm text-gray-500">{customer.siteLocation}</p>
            <p className="text-sm text-gray-500">{customer.status} </p>
            <p className="text-sm text-gray-500">{customer.lastFollowup}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
