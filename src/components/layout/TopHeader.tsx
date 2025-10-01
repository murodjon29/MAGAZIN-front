'use client'

import { Link, usePathname } from "@/i18n/navigation";
import PhoneIcon from "@/assets/icons/Phone.svg";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
const TopHeader = () => {
  const links = [
    {
      title: "aboutUs",
      href: "/about-us",
    },

    {
      title: "stores",
      href: "/stores",
    },

    {
      title: "paymentAndDelivery",
      href: "/payment-and-delivery",
    },

    {
      title: "orderStatus",
      href: "/order-status",
    },

    {
      title: "returned",
      href: "/returned",
    },

    {
      title: "contacts",
      href: "/contacts",
    },
  ];

  const t = useTranslations("topHeader");
  const locale = useLocale();
  const pathname = usePathname();
  return (
    <div className="flex items-center justify-end gap-[74px]">
      <nav className="hidden lg:flex items-center gap-5">
        {links.map((link) => (
          <Link href={link.href} key={link.title}>
            {t(link.title)}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2 bg-background px-2 py-1 rounded-full">
        <Link className={cn(locale === 'uz' ? 'bg-white' : '', 'flex items-center justify-center w-7 h-7  rounded-full' )} href={{href: '/', pathname: pathname}} locale="uz">UZ</Link>
        <Link className={cn(locale === 'ru' ? 'bg-white' : '', 'flex items-center justify-center w-7 h-7  rounded-full')} href={{href: '/', pathname: pathname}} locale="ru">RU</Link>
      </div>
      <div>
        <button className="flex items-center gap-2">
          <Image src={PhoneIcon} alt="phone" width={20} height={20} />
          <span>+7 (812) 834-84-88</span>
        </button>
      </div>
    </div>
  );
};

export default TopHeader;
