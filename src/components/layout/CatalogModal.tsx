"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  BrandType,
  Catalog,
  CatalogDataType,
  SubCatalog,
  Category,
} from "@/types";
import { Link } from "@/i18n/navigation";
import { Skeleton } from "../ui/skeleton";

const CatalogModal = () => {
  const [brand, setBrand] = useState<BrandType[]>([]);
  const [CatalogData, setCatalogData] = useState<CatalogDataType>({
    catalog: [],
    subcatalog: [],
    category: [],
  });

  const [filteredCatalog, setFilteredCatalog] = useState<{
    subcatalog: SubCatalog[];
    category: Category[];
  }>({ subcatalog: [], category: [] });

  const [active, setActive] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const FetchData = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get("http://13.222.190.158:5050/catalog");
      const subcatalog = await axios.get(
        "http://13.222.190.158:5050/sub-catalog"
      );
      const brand = await axios.get("http://13.222.190.158:5050/brand");
      const category = await axios.get("http://13.222.190.158:5050/category");

      setCatalogData({
        catalog: res.data.data,
        subcatalog: subcatalog.data.data,
        category: category.data.data,
      });
      setBrand(brand.data.data || []);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const handleFilterCatalog = (item: Catalog) => {
    setActive(item.id);

    const filteredSub = CatalogData.subcatalog.filter(
      (sub) => sub.catalog.id === item.id
    );
    const filteredCat = CatalogData.category.filter(
      (cat) =>
        cat.subCatalog.id && filteredSub.some((s) => s.id === cat.subCatalog.id)
    );

    setFilteredCatalog({ subcatalog: filteredSub, category: filteredCat });
  };

  useEffect(() => {
    if (CatalogData.catalog.length > 0 && active === null) {
      handleFilterCatalog(CatalogData.catalog[0]);
    }
  }, [CatalogData]);

  useEffect(() => {
    FetchData();
  }, []);

  return (
    <div className="flex gap-8 w-full absolute bg-white top-17 pt-5 z-50">
      <div className="flex flex-col max-w-[393px] gap-2">
        {CatalogData.catalog?.map((item: Catalog) => (
          <button
            className={cn(
              "text-start px-5 py-3 rounded-md flex items-center justify-between transition",
              active === item.id
                ? "bg-white text-primary shadow-xl"
                : "bg-background"
            )}
            onMouseEnter={() => handleFilterCatalog(item)}
            key={item.id}
          >
            {isLoading ? (
              <Skeleton className="h-5 w-5 inline-block mr-2" />
            ) : (
              <span className="inline-block w-5 h-5 mr-2" />
            )}
            {isLoading ? (
              <Skeleton className="h-5 w-full" />
            ) : (
              <span>{item.name}</span>
            )}
            <ArrowRight />
          </button>
        ))}
        {isLoading && (
          <>
            <Skeleton className="h-10 w-full rounded-md my-1" />
            <Skeleton className="h-10 w-full rounded-md my-1" />
          </>
        )}
      </div>

      <div className="flex flex-col gap-5">
        <div className="col-span-4 flex gap-4">
          {isLoading
            ? 
              Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex justify-center w-[113px] h-[66px] items-center border border-gray-200 rounded-md bg-white"
                >
                </div>
              ))
            : brand?.map((item: BrandType) => (
                <div
                  className="flex justify-center w-[113px] h-[66px] items-center border border-gray-200 rounded-md bg-white"
                  key={item.id}
                >
                  <Image
                    src={item.image.url}
                    alt="brand image"
                    width={50}
                    height={50}
                  />
                </div>
              ))}
        </div>

        <div className="flex gap-5 flex-wrap">
          {isLoading
            ? Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} >
                 
                  <div className="flex flex-col gap-2 w-full h-[400px]">
                    <Skeleton className="h-3 w-40" />
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                </div>
              ))
            : filteredCatalog.subcatalog.map((sub) => (
                <div key={sub.id} className="flex flex-col gap-2">
                  <Link
                    href={`/catalog/${sub.id}`}
                    className="font-bold text-gray-800"
                  >
                    {sub.name}
                  </Link>
                  <ul className="flex flex-col gap-1">
                    {filteredCatalog.category
                      .filter((cat) => cat.subCatalog.id === sub.id)
                      .map((cat) => (
                        <li
                          key={cat.id}
                          className="text-sm text-gray-600 hover:text-primary cursor-pointer"
                        >
                          <Link href={`/category/${cat.id}`}> {cat.name}</Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default CatalogModal;
