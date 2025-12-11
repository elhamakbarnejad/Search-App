import React from "react";
import ProductCard from "./Product-card";
import EmptyList from "../Empty-list";
import Button from "../Button";

export default function Products({ products, isSomeSerched=false, onEmpty }) {
  return (
    <div className="products-container">
      <div className="products-title-btn-container">
        <h2 className="products-title">Related products</h2>
        {isSomeSerched ? <Button onClick={onEmpty} >Empty card</Button> : null}
      </div>
      {products.length ? (
        <>
          {products.map((product,key) => {
            return <ProductCard {...product} key={key}></ProductCard>;
          })}
        </>
      ) : (
        <EmptyList></EmptyList>
      )}
    </div>
  );
}
