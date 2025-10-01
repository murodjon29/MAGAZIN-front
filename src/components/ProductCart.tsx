"use client";

import { ProductType } from "@/types";
import { Bell, ChartColumn, Heart, Star } from "lucide-react";
import Image from "next/image";
import React, { FC } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { useCart } from "./store/useCart";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "@/i18n/navigation";
import { useFavorites } from "./store/useFavorites";

const ProductCart: FC<ProductType> = ({
  title,
  id,
  images,
  price,
  discountPercentage,
  rating,
  tags,
  category,
}) => {
  const discountAmount = (price * discountPercentage) / 100;
  const discountPrice = price - discountAmount;

  const { addCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();

  const isFavorited = favorites.some((item) => item.id === id);

  return (
    <div className="product-card mt-[15px] pt-[15px] px-[15px] rounded-md h-fit w-full border border-gray-100 shadow-sm hover:shadow-md transition">
      <Link href={`/product/${id}`}>
        <Swiper
          slidesPerView={1}
          pagination={{ clickable: true }}
          modules={[Pagination]}
          className="relative"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="flex justify-center items-center relative">
                <div className="flex gap-1 absolute text-white top-1 left-3 z-10">
                  {tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs whitespace-nowrap rounded-[2px] bg-primary px-1 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Image
                  src={image}
                  alt={title}
                  width={170}
                  height={170}
                  className="mt-5 max-h-[170px] object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Link>

      <div className="flex flex-col gap-2 mt-3">
        <div className="text-[#FFB000] flex items-center gap-1">
          <Star width={17} height={15} fill="#FFB000" />
          <span className="text-sm font-semibold">{rating}</span>
        </div>

        <Link href={`/product/${id}`}>
          <span className="line-clamp-1 font-semibold hover:text-primary transition">
            {title}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-[20px] text-primary font-semibold">
            ${discountPrice.toFixed(2)}
          </span>
          <span className="text-sm line-through text-[#8C8C8C]">
            ${price.toFixed(2)}
          </span>
        </div>

        <button
          onClick={() =>
            addCart({
              title,
              id,
              images,
              price,
              discountPercentage,
              rating,
              tags,
              count: 1,
              category,
            })
          }
          className="bg-primary text-white py-2.5 w-full rounded-xl hover:bg-primary/90 transition"
        >
          В корзину
        </button>
      </div>

      <div className="flex justify-between items-center py-5 border-t mt-3">
        <button
          onClick={() =>
            toggleFavorite({
              title,
              id,
              images,
              price,
              discountPercentage,
              rating,
              tags,
              category,
              count: 1,
            })
          }
          className={`transition ${
            isFavorited ? "text-primary" : "text-gray-600 hover:text-primary"
          }`}
        >
          <Heart height={22} fill={isFavorited ? "currentColor" : "none"} />
        </button>
        <button className="text-gray-600 hover:text-primary transition">
          <ChartColumn height={22} />
        </button>
        <button className="text-gray-600 hover:text-primary transition">
          <Bell height={22} />
        </button>
      </div>
    </div>
  );
};

export default ProductCart;
