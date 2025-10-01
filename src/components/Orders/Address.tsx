import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";

const regions = [
  "Andijon viloyati",
  "Buxoro viloyati",
  "Farg‘ona viloyati",
  "Jizzax viloyati",
  "Xorazm viloyati",
  "Namangan viloyati",
  "Navoiy viloyati",
  "Samarqand viloyati",
  "Sirdaryo viloyati",
  "Surxondaryo viloyati",
  "Toshkent viloyati",
  "Qashqadaryo viloyati",
  "Qoraqalpog‘iston Respublikasi viloyati",
];

const Address = () => {
  return (
    <form className="grid grid-cols-3 gap-4">
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Viloyatni tanlang" />
        </SelectTrigger>
        <SelectContent>
          {regions.map((region, index) => (
            <SelectItem key={index} value={region}>
              {region}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input placeholder="Manzil" />
      <Input placeholder="Ko'cha"  />
      <Input placeholder="Uy"  />


      <Input placeholder="Qo'shimcha telefon raqami" />
      <Input placeholder="Kammentariya" />

    </form>
  );
};

export default Address;
