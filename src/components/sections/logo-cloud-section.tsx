"use client";

import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const logos = [
  "logo-techcorp",
  "logo-innovateio",
  "logo-datainsights",
  "logo-globex",
  "logo-quantum",
  "logo-apex",
  "logo-summit",
  "logo-pioneer",
];

export default function LogoCloudSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true }),
  );

  const logoImages = logos
    .map((id) => PlaceHolderImages.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section id="logo-cloud" className="w-full bg-secondary py-12 md:py-16">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <h3 className="text-center text-lg font-semibold text-muted-foreground mb-8">
          Trusted by the world's leading companies
        </h3>
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: "start",
            loop: true,
          }}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          className="w-full"
        >
          <CarouselContent className="-ml-8">
            {logoImages.map(
              (logo) =>
                logo && (
                  <CarouselItem
                    key={logo.id}
                    className="basis-1/2 md:basis-1/3 lg:basis-1/6 pl-8"
                  >
                    <div className="relative h-12 w-full flex justify-center items-center">
                      <Image
                        src={logo.imageUrl}
                        alt={logo.description}
                        width={150}
                        height={50}
                        className="object-contain"
                        data-ai-hint={logo.imageHint}
                      />
                    </div>
                  </CarouselItem>
                ),
            )}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
