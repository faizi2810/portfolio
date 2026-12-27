"use client";

import { useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { BiLinkExternal } from "react-icons/bi";
import { AiFillGithub, AiFillYoutube } from "react-icons/ai";
import { Icon } from "@iconify/react";
import { Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import ImageLightbox from "./image-lightbox";

type ProjectProps = {
  title: string;
  description: string;
  tags: readonly string[];
  icons: readonly string[];
  imageUrl: string | StaticImageData;
  githubLink?: string;
  demoLink?: string;
  urlLink?: string;
  imageClasses?: string
};

export default function Project({
  title,
  description,
  icons,
  imageUrl,
  githubLink,
  demoLink,
  urlLink,
  imageClasses
}: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgess,
        opacity: opacityProgess,
      }}
      className="group mb-3 sm:mb-8 last:mb-0"
    >
      <section className="bg-gray-100 max-w-[58rem] border border-black/5 rounded-lg overflow-hidden sm:pr-8 relative lg:min-h-[21rem] hover:bg-gray-200 transition dark:text-white dark:bg-white/10 dark:hover:bg-white/20">
        <div className="pt-4 pb-7 px-5 md:pl-10 md:pr-2 md:pt-10 lg:max-w-[50%] flex flex-col h-full">
          <h3 className="text-2xl font-semibold mb-4">{title}</h3>
          <ul className="flex flex-wrap gap-2 mb-3 sm:mt-auto">
            <p className="font-bold text-gray-500 dark:text-white/70">
              Made with:{" "}
            </p>
            {icons.map((icon, iconIndex) => (
              <Icon key={iconIndex} icon={icon} className="mr-3 text-3xl" />
            ))}
          </ul>
          <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70 mb-3">
            {description}
          </p>
          <div className="flex">
            {urlLink && (
              <a
                href={urlLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-[#111827] text-white py-2 px-4 mr-2 rounded-full hover:scale-105"
              >
                <BiLinkExternal className="mr-1" /> Live
              </a>
            )}

            {demoLink && (
              <a
                href={demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-[#111827] text-white py-2 px-4 mr-2 rounded-full hover:scale-105"
              >
                <AiFillYoutube className="mr-1" /> Demo
              </a>
            )}

            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center border border-[#111827] py-2 px-4 rounded-full mr-2 text-[#111827] hover:scale-105 dark:border-white dark:text-white dark:border-opacity-40"
              >
                <AiFillGithub className="mr-1 opacity-70" />{" "}
                <span className="opacity-70">GitHub</span>
              </a>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Enlarge the ${title} screenshot`}
          className={cn("absolute hidden lg:block top-[60px] -right-10 w-[28.25rem] cursor-zoom-in transition lg:scale-[1.1] lg:hover:scale-[1.13] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900 dark:focus-visible:outline-white", imageClasses)}
        >
          <Image
            width={1748}
            height={1337}
            src={imageUrl}
            alt={`${title} screenshot`}
            quality={95}
            className="block w-full rounded-t-lg shadow-2xl"
          />
          <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-gray-900/80 px-3 py-1 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" /> Click to enlarge
          </span>
        </button>
      </section>

      {lightboxOpen && (
        <ImageLightbox
          src={imageUrl}
          alt={`${title} screenshot`}
          caption={title}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </motion.div>
  );
}
