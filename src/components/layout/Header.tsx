"use client";

import React, { useState, useEffect } from "react";
import {
  HeartIcon,
  MenuIcon,
  ShoppingCart,
  UserRoundIcon,
  X,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import CatalogModal from "./CatalogModal";
import SearchModal from "../SearchModal";
import { useCart } from "../store/useCart";
import { useFavorites } from "../store/useFavorites";

const Header = () => {
  const [openCatalog, setOpenCatalog] = useState(false);
  const { products } = useCart();
  const { favorites } = useFavorites();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const actions = [
    {
      title: "Избранное",
      href: "/favorites",
      icon: HeartIcon,
      count: mounted ? favorites.length : 0, 
    },
    {
      title: "Корзина",
      href: "/cart",
      icon: ShoppingCart,
      count: mounted ? products.length : 0, 
    },
  ];

  return (
    <div className="relative">
      <div className="mt-[35px] flex items-center gap-6 justify-between">
        <Link href="/">Logo</Link>

        <button
          onClick={() => setOpenCatalog(!openCatalog)}
          className="bg-primary gap-2 rounded-md flex items-center px-5 py-3.5 text-[15px] font-semibold text-white h-[46px] w-[144px] md:min-w-[144px]"
        >
          {openCatalog ? (
            <>
              <X />
              <span className="hidden md:inline-block">Каталог</span>
            </>
          ) : (
            <>
              <MenuIcon />
              <span className="hidden md:inline-block">Каталог</span>
            </>
          )}
        </button>

        <SearchModal />

        <div className="hidden md:flex items-center gap-4">
          {actions.map((action) => (
            <Link
              href={action.href}
              key={action.title}
              className="relative flex flex-col justify-center items-center gap-1"
            >
              <action.icon />
              {action.count > 0 && mounted && ( 
                <span className="absolute -top-3 right-1 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                  {action.count}
                </span>
              )}
              <span>{action.title}</span>
            </Link>
          ))}

          <button className="flex flex-col justify-center items-center gap-1">
            <UserRoundIcon />
            <span>Войти</span>
          </button>
        </div>
      </div>

      {openCatalog && <CatalogModal />}
    </div>
  );
};

export default Header;
