import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Products from "./components/Products";
import Footer from "./components/Footer";
import SearchInput from "./components/Search-input";
import BaseData from "../data/products.js";
export default function App() {
  const [allData, setAllData] = useState([...BaseData]);
  const [searchValue, setSearchValue] = useState("");
  // const [debouncedValue, setDebouncedValue] = useState("");

  const filterAllData = () => {
    const filteredDta = BaseData.filter((data) => {
      return (
        data.title
          .toLowerCase()
          // .includes(debouncedValue.toLowerCase().trim());
          .includes(searchValue.toLowerCase().trim())
      );
    });
    setAllData(filteredDta);
  };
  const emptyCardHandler = () => {
    setSearchValue("");
    setAllData([...BaseData]);
  };
  useEffect(() => {
    const setTimeDebouncedValue = setTimeout(() => {
      // setDebouncedValue(searchValue);
      filterAllData();
    }, 1000);
    return () => {
      clearTimeout(setTimeDebouncedValue);
    };
    // filterAllData();
  }, [searchValue]);

  //هرچی کامنت کردمبرا راه حل دوم از debounce کردن سرچ هست تا یک تاخییر یک ثانیه یا نیم ثانیه ای بندازیم و با هر کلیلک درخواست سرچ به سرور نرود بلکه کلمه کامل شود
  // useEffect(()=>{
  //         filterAllData();

  // },[debouncedValue])
  return (
    <div>
      <Header></Header>
      <div className="input-products-container">
        <SearchInput
          inputValue={searchValue}
          onValue={(value) => {
            setSearchValue(value);
          }}
        ></SearchInput>

        <Products
          products={allData}
          // isSomeSerched={String(searchValue).length}
          isSomeSerched={searchValue.trim().length > 0}
          onEmpty={emptyCardHandler}
        ></Products>
      </div>

      <Footer></Footer>
    </div>
  );
}
