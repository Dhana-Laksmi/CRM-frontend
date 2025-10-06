import React from "react";
import Card from "../components/Card";
import SearchBar from "../components/Searchbar";
import CustomerList from "../components/CustomerList";
import LoginPage from "./LoginPage";
import CustomerListing from "../components/CustomerListing";

export const Home = () => {
  return (
    <>
      <div className="min-h-screen ">
        <SearchBar />
        <CustomerListing />
      </div>
    </>
  );
};
