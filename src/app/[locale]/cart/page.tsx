"use client";

import { useCart } from "@/components/store/useCart";
import useOrder from "@/components/store/useOrder";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ProductType } from "@/types";
import { BrushCleaning, Minus, Plus, ScanLine, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useRouter } from "@/i18n/navigation";

const Cart = () => {
  const {
    clearCart,
    removeProduct,
    products,
    decrementProduct,
    incrementProduct,
  } = useCart();

  const [orderData, setOrderData] = React.useState<ProductType[]>([]);
  const {setProducts} = useOrder()

  const router = useRouter();

  const getOrder = () => {
    setProducts(orderData);
    router.push("/order");
  };

  const handleOrder = (checked: boolean, product: ProductType) => {
    if (checked) {
      setOrderData([...orderData, product]);
    }else {
      const newData = orderData.filter((item: ProductType) => item.id !== product.id);
      setOrderData(newData);
    }
  };

  return (
    <div className="mt-8">
      <h1 className="text-2xl font-bold">Корзина</h1>
      <ul>
        {products.map((product) => (
          <li
            key={product.id}
            className="flex items-center justify-between py-2 not-last:border-b-1"
          >
            <Checkbox onCheckedChange={(checked: boolean) => handleOrder(checked, product)} />
            <div className="flex  items-center justify-between gap-4">
              <Image
                src={product.images[0]}
                alt={product.title}
                width={100}
                height={100}
              />
              <h2 className="font-semibold text-lg">{product.title}</h2>
            </div>
            <div>
              <span className="font-bold text-primary">
                ${product.discountPercentage}
              </span>
            </div>
            <div>
              <div className="flex items-center justify-between border-1 bg-background px-2 py-1 rounded-md">
                <button
                  onClick={() => decrementProduct(product.id)}
                  className="cursor-pointer"
                >
                  <Minus />
                </button>
                <span className="px-4 text-lg font-bold">{product.count}</span>
                <button
                  onClick={() => incrementProduct(product.id)}
                  className="cursor-pointer"
                >
                  <Plus />
                </button>
              </div>
            </div>
            <div>
              <Button onClick={() => removeProduct(product.id)}>
                <Trash2 />
              </Button>
            </div>
          </li>
        ))}
      </ul>
      {products.length ? (
        <div className="mt-8 flex justify-center gap-4">
          <Button onClick={clearCart}>
            <BrushCleaning /> clear
          </Button>
          <Button onClick={getOrder} disabled={!orderData.length} className="disabled:cursor-not-allowed disabled:opacity-50  flex items-center justify-center w-[178px] h-[37px] bg-primary text-white rounded-md">
            <ScanLine /> <span>Оформить заказ</span>
          </Button>
        </div>
      ) : (
        <div className="mt-[300px] flex flex-col items-center justify-center gap-3">
          <h2 className="text-md text-gray-600">Корзина пуста</h2>
          <Link
            href={"/"}
            className="flex items-center justify-center w-[178px] h-[37px] bg-primary text-white rounded-md"
          >
            Перейти в каталог
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
