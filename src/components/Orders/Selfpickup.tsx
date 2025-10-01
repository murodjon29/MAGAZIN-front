import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import YandexMap from "../Map";
import { Link } from "@/i18n/navigation";
const shops = [
  {
    name: "Mediapark Urgench",
    address: "Al-Khorezmi ko‘chasi 66, Urgench",
    coords: [41.5532, 60.6337],
  },
  {
    name: "Gipermarket Urgench",
    address: "Jayxun ko‘chasi 20, Urgench",
    coords: [41.5501, 60.6325],
  },
  {
    name: "Savdo Markazi Khorezm",
    address: "Al-Khorezmi 81, Urgench",
    coords: [41.5479, 60.6291],
  },
  {
    name: "Uzum Market",
    address: "Mustaqillik ko‘chasi 14, Urgench",
    coords: [41.5527, 60.6389],
  },
  {
    name: "Click Office",
    address: "Amir Temur ko‘chasi 5, Urgench",
    coords: [41.5451, 60.6403],
  },
  {
    name: "Payme Service",
    address: "Najmiddin Kubro ko‘chasi 3, Urgench",
    coords: [41.5422, 60.659],
  },
  {
    name: "ARKAKS Shop",
    address: "Al-Khorezmi ko‘chasi 41, Urgench",
    coords: [41.5445, 60.6311],
  },
  {
    name: "Legion Shop 17",
    address: "Khanka ko‘chasi 146, Urgench",
    coords: [41.541, 60.6375],
  },
  {
    name: "Marplast Shop",
    address: "Al-Khorezmi 142A, Urgench",
    coords: [41.5487, 60.6352],
  },
  {
    name: "Dekhkan Bozor",
    address: "Bozor markazi, Urgench",
    coords: [41.5555, 60.63],
  },
];

const Selfpickup = () => {
  const [selected, setSelected] = React.useState(shops[0].name);
  return (
    <div>
      <Tabs defaultValue="list">
        <div className="flex justify-end">
          <TabsList  className="w-[200px]">
            <TabsTrigger
              value="list"
              className="data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              List
            </TabsTrigger>
            <TabsTrigger
              value="map"
              className="data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Map
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="list">
          <RadioGroup
            onValueChange={(value) => setSelected(value)}
            defaultValue={shops[0].name}
            className="flex flex-col gap-2"
          >
            {shops.map((shop) => (
              <div
                key={shop.coords[0]}
                className=" flex items-center py-2   "
              >
                <RadioGroupItem
                  className="opacity-0"
                  value={shop.name}
                  id={shop.name}
                ></RadioGroupItem>
                <Label
                  className={cn(
                    "w-full flex items-start px-4 flex-col border border-gray-300 py-2 text-md rounded-md",
                    selected === shop.name && "text-primary border-primary"
                  )}
                  htmlFor={shop.name}
                >
                  <p>{shop.name}</p>
                  <p>{shop.address}</p>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </TabsContent>
        <TabsContent value="map">
          <YandexMap stores={shops} />
        </TabsContent>
      </Tabs>

      <Link href={'/order/success'} className="flex justify-end">
        <Button className="mt-4 ">Buyurtma berish</Button>
      </Link>
    </div>
  );
};

export default Selfpickup;
