"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, ArrowRight } from "lucide-react";

const images = [
  "https://images.uzum.uz/d2rfj6b4eu2h0tmq7c60/main_page_banner.jpg",
  "https://images.uzum.uz/d2h4cfviub316grot43g/main_page_banner.jpg",
  "https://images.uzum.uz/d266aoniub3br320dj10/main_page_banner.jpg",
];

export default function CarouselDemo() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
    },
    [
      Autoplay({
        delay: 5000,
        stopOnInteraction: true,
      }),
    ]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative mt-10">
      {/* Carousel */}
      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex">
          {images.map((imageUrl, index) => (
            <div
              className="embla__slide flex-[0_0_100%] relative"
              key={index}
            >
              <Image
                src={imageUrl}
                alt={`Image ${index}`}
                className="w-full h-[500px] object-cover rounded-xl"
                width={1200}
                height={500}
                priority
              />
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next buttons */}
      <button
        className="absolute left-2 top-1/2 -translate-y-1/2 w bg-gray-50/85 text-primary p-1.5 rounded-full"
        onClick={() => emblaApi && emblaApi.scrollPrev()}
      >
        <ArrowLeft width={20} height={20} />
      </button>
      <button
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-50/85 text-primary p-1.5 rounded-full"
        onClick={() => emblaApi && emblaApi.scrollNext()}
      >
        <ArrowRight width={20} height={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 w-full flex justify-center gap-2 mt-3">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            className={`w-8 h-1 rounded-full ${
              index === selectedIndex ? "bg-primary" : "bg-gray-400"
            }`}
            onClick={() => emblaApi && emblaApi.scrollTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
