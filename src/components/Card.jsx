import customers from "../assets/customers.json";
export default function Card() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 p-4">
        {customers.map((customer) => (
          <div
            key={customer.id}
            className="bg-slate-300 shadow-md rounded-2xl p-5 flex flex-col items-center hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={customer.avatar}
              alt={customer.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-indigo-500"
            />
            <h2 className="mt-3 text-lg font-semibold text-gray-800">
              {customer.name}
            </h2>
            <p className="text-sm text-gray-500">{customer.email}</p>
            <p className="text-sm text-gray-500">{customer.phone}</p>
            <p className="text-sm text-gray-500">{customer.location}</p>

            <button className="mt-4 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors duration-300">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
