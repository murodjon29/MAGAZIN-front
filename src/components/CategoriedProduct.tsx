"use client";

import React, { FC, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import axios from "axios";
import { ProductType } from "@/types";
import ProductCart from "./ProductCart";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Category {
  slug: string;
  name: string;
}

interface Props {
  title: string;
  categories: Category[];
}

const CategoriedProduct: FC<Props> = ({ title, categories }) => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");

  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start" });
  const [catEmblaRef] = useEmblaCarousel({  align: "start" });

  // Fetch products
  const fetchData = async () => {
    try {
      const slug = activeCategory === "all" ? "" : `category/${activeCategory}`;
      const res = await axios.get(`https://dummyjson.com/products/${slug}`);
      setProducts(res.data.products ?? []);
    } catch (error) {
      console.error(error);
      setProducts([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeCategory]);

  return (
    <div className="relative mt-10">
      {/* Title + Categories in one row */}
      <div className="flex items-center justify-between mb-6 gap-20">
        <h2 className="text-2xl font-bold whitespace-nowrap">{title}</h2>

        {/* Category Tabs Carousel */}
        <div className="relative flex-1 ml-4">
          <div className="overflow-hidden" ref={catEmblaRef}>
            <div className="flex">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2 mr-2 rounded-md border text-sm transition ${
                  activeCategory === "all"
                    ? "bg-primary text-white border-primary"
                    : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-4 py-2 mr-2 rounded-md border text-sm transition ${
                    activeCategory === cat.slug
                      ? "bg-primary text-white border-primary"
                      : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Products Carousel */}
      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex">
          {products.map((product) => (
            <div
              key={product.id}
              className="embla__slide px-2 min-w-[250px] max-w-[250px]"
            >
              <ProductCart {...product} />
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next buttons for products */}
      <button
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-50/80 text-primary p-1.5 rounded-full"
        onClick={() => emblaApi && emblaApi.scrollPrev()}
      >
        <ArrowLeft width={20} height={20} />
      </button>
      <button
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-50/80 text-primary p-1.5 rounded-full"
        onClick={() => emblaApi && emblaApi.scrollNext()}
      >
        <ArrowRight width={20} height={20} />
      </button>
    </div>
  );
};

export default CategoriedProduct;
