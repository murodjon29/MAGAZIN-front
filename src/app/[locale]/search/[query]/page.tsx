import ProductCarousel from "@/components/ProductCarousel";
import axios from "axios";
import React from "react";

interface Props {
  params: Promise<{
    query: string;
  }>;
}

const Search = async ({ params }: Props) => {
  try {
    const { query } = await params;
    

    const result = await axios.get(
      `https://dummyjson.com/products/search?q=${query}`
    );
    
    return (
      <div className="mt-8">
        <h1 className="text-3xl font-semibold">{query}</h1>
        <ProductCarousel products={result.data.products} />
      </div>
    );
  } catch (error) {
    return <div>Serverda Hatolik</div>;
  }
};

export default Search;
