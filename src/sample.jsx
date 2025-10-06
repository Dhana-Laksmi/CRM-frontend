import { useState } from "react";
import "./App.css";
import Card from "./components/Card";
import CustomerDetails from "./components/CustomerDetails";
import CustomerForm from "./components/CustomerForm";
import SearchBar from "./components/Searchbar";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <h1>Vite + React</h1> */}
      <section>
        <div className="2xl:container mx-auto">
          <div className="w-90% mx-auto grid grid-cols-1 md:grid-cols-2">
            <div>
              <CustomerDetails />
            </div>
            <div className="flex flex-col">

              <SearchBar />
                <Card />
              </div>
            </div>
        </div>
      </section>
    </>
  );
}

export default App;
