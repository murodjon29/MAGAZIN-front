"use client";

import axios from "axios";
import Image from "next/image";
import React, { FC, useEffect, useState, useCallback, use } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { useCart } from "@/components/store/useCart";
import ProductCart from "@/components/ProductCart";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export interface ProductType {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  count: number;
}

const ProductDatailes: FC<Props> = ({ params }) => {
  const { id } = use(params);
  const [productData, setProductData] = useState<ProductType | null>(null);
  const [allProducts, setAllProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);

  const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaThumbRef] = useEmblaCarousel({ containScroll: "keepSnaps", dragFree: true });
  const [emblaRelatedRef, emblaRelatedApi] = useEmblaCarousel({ loop: true, slidesToScroll: 1 });

  const { addCart } = useCart();

  const onSelect = useCallback(() => {
    if (!emblaMainApi) return;
    setSelectedIndex(emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi]);

  useEffect(() => {
    if (emblaMainApi) {
      emblaMainApi.on("select", onSelect);
      onSelect();
    }
  }, [emblaMainApi, onSelect]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get<ProductType>(
          `https://dummyjson.com/products/${id}`
        );
        const allProduct = await axios.get(`https://dummyjson.com/products/category/${data.category}`);
        setAllProducts(allProduct.data.products);
        setProductData(data);
      } catch (error) {
        console.error("Mahsulot yuklashda xatolik:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading)
    return <div className="bg-gray-200 animate-pulse w-full h-96"></div>;
  if (!productData) return <div>Serverda Hatolik</div>;

  const renderStars = (rating: number) => {
    const stars = [];
    const roundedRating = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={20}
          className={
            i <= roundedRating
              ? "text-yellow-500 fill-yellow-500"
              : "text-gray-300"
          }
        />
      );
    }
    return stars;
  };

  return (
    <div className="p-4 mt-5">
      <h1 className="text-2xl font-bold">{productData.title}</h1>
      <div className="flex items-center flex-wrap">
        {productData.tags.map((tag, index) => (
          <span
            key={index}
            className="flex items-center rounded-md mt-3 px-3 py-1 text-sm font-medium text-white bg-primary mr-2"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex flex-col lg:flex-row gap-10 mt-6">
        <div>
          <div className="embla w-[300px] h-[300px]" ref={emblaMainRef}>
            <div className="embla__container flex">
              {productData.images.map((image, index) => (
                <div
                  className="embla__slide flex items-center justify-center"
                  key={index}
                >
                  <Image
                    src={image}
                    alt={productData.title}
                    width={500}
                    height={200}
                    className="rounded-md object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="embla mt-4" ref={emblaThumbRef}>
            <div className="embla__container flex gap-3">
              {productData.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => emblaMainApi && emblaMainApi.scrollTo(index)}
                  className={`border-2 rounded-md overflow-hidden ${
                    selectedIndex === index
                      ? "border-primary"
                      : "border-transparent"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Thumbnail ${index}`}
                    width={70}
                    height={70}
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-between gap-40 w-full">
          <p className="text-gray-700">{productData.description}</p>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              {renderStars(productData.rating)}
            </div>
            <div className="text-xl font-bold text-primary">
              ${productData.price}{" "}
              <span className="line-through text-gray-400 text-sm ml-2">
                {Math.round(
                  productData.price / (1 - productData.discountPercentage / 100)
                )}
              </span>
            </div>
            <button
              onClick={() => addCart(productData)}
              className="bg-primary text-white w-[200px] px-5 py-2 rounded-md"
            >
              Savatga qo'shish
            </button>
          </div>
        </div>
      </div>
      <h2 className="text-xl font-semibold mt-10">O‘xshash mahsulotlar</h2>
      <div className="relative">
        <div className="embla mt-5" ref={emblaRelatedRef}>
          <div className="embla__container flex gap-4">
            {allProducts.map((product) => (
              <div key={product.id} className="embla__slide product_carousel">
                <ProductCart {...product} />
              </div>
            ))}
          </div>
        </div>
        <button
          onClick={() => emblaRelatedApi && emblaRelatedApi.scrollPrev()}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white text-primary shadow p-2 rounded-full"
        >
          <ArrowLeft />
        </button>
        <button
          onClick={() => emblaRelatedApi && emblaRelatedApi.scrollNext()}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white text-primary shadow p-2 rounded-full"
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
};

export default ProductDatailes;
