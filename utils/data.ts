import { AboutUsCounterProps } from "@/components/sections/about-us/about-us-counter";
import { ClassItemProps } from "@/components/sections/our-classes/class-item";
import { ServiceItemProps } from "@/components/sections/services/service-item";

import service01 from "@/public/images/service01.png";
import service02 from "@/public/images/service02.png";
import service03 from "@/public/images/service03.png";
import service04 from "@/public/images/service04.png";

import class01 from "@/public/images/class01.png";
import class02 from "@/public/images/class02.png";
import class03 from "@/public/images/class03.png";
import class04 from "@/public/images/class04.png";

import education01 from "@/public/images/education01.png";
import education02 from "@/public/images/education02.png";

import stat01 from "@/public/images/stat01.png";
import stat02 from "@/public/images/stat02.png";
import stat03 from "@/public/images/stat03.png";
import stat04 from "@/public/images/stat04.png";

import { EducationItemProps } from "@/components/sections/education/education-item";
import { StatisticItemProps } from "@/components/sections/statistics/statistic-item";

export const NavBarItems = [
  {
    title: "Home",
    url: "/",
  },
  {
    title: "Slime Shop",
    url: "/",
  },
  {
    title: "Subscription Box",
    url: "/",
  },
  {
    title: "Gift Card",
    url: "/",
  },
  {
    title: "Slime FAQ",
    url: "/",
  },
  {
    title: "About",
    url: "/",
  },
  {
    title: "Contact Us",
    url: "/",
  },
] as const;

export const serviceItemData: ServiceItemProps[] = [
  {
    title: "Bus Service",
    description:
      "ubiquitous models rather than parallel initiatives. Seamlessly reinvent success.",
    imageSrc: service01,
  },
  {
    title: "Bus Service",
    description:
      "ubiquitous models rather than parallel initiatives. Seamlessly reinvent success.",
    imageSrc: service02,
  },
  {
    title: "Music Training",
    description:
      "ubiquitous models rather than parallel initiatives. Seamlessly reinvent success.",
    imageSrc: service03,
  },
  {
    title: "Best Teachers",
    description:
      "ubiquitous models rather than parallel initiatives. Seamlessly reinvent success.",
    imageSrc: service04,
  },
];

export const AboutUsCounterData: AboutUsCounterProps[] = [
  {
    count: 45,
    title: "Qualified Teachers",
  },
  {
    count: 20,
    title: "Years Of Experience",
  },
  {
    count: 565,
    title: "Students Enrolled",
  },
  {
    count: 15,
    title: "Total Groups",
  },
];

export const ClassItemsData: ClassItemProps[] = [
  {
    age: "3-5 Years",
    capacity: "30 Kids",
    description:
      "Interactively brand client center through is customized value good ideas.",
    image: class01,
    price: 45,
    time: "8-10 am",
    title: "Language Class",
  },
  {
    age: "3-5 Years",
    capacity: "35 Kids",
    description:
      "Interactively brand client center through is customized value good ideas.",
    image: class02,
    price: 47,
    time: "9-11 am",
    title: "Drawing Class",
  },
  {
    age: "3-5 Years",
    capacity: "30 Kids",
    description:
      "Interactively brand client center through is customized value good ideas.",
    image: class03,
    price: 45,
    time: "8-10 am",
    title: "Mathematics Class",
  },
  {
    age: "3-5 Years",
    capacity: "30 Kids",
    description:
      "Interactively brand client center through is customized value good ideas.",
    image: class04,
    price: 45,
    time: "8-10 am",
    title: "Language Class",
  },
  {
    age: "3-5 Years",
    capacity: "30 Kids",
    description:
      "Interactively brand client center through is customized value good ideas.",
    image: class01,
    price: 45,
    time: "8-10 am",
    title: "Language Class",
  },
  {
    age: "3-5 Years",
    capacity: "35 Kids",
    description:
      "Interactively brand client center through is customized value good ideas.",
    image: class02,
    price: 47,
    time: "9-11 am",
    title: "Drawing Class",
  },
  {
    age: "3-5 Years",
    capacity: "30 Kids",
    description:
      "Interactively brand client center through is customized value good ideas.",
    image: class03,
    price: 45,
    time: "8-10 am",
    title: "Mathematics Class",
  },
  {
    age: "3-5 Years",
    capacity: "30 Kids",
    description:
      "Interactively brand client center through is customized value good ideas.",
    image: class04,
    price: 45,
    time: "8-10 am",
    title: "Language Class",
  },
];
export const educationItemData: EducationItemProps[] = [
  {
    title: "Online Class",
    image: education01,
    description: "Eu turpis egestas pretium aenean pharetra magna ac.",
  },
  {
    title: "Formal Tuition",
    image: education02,
    description: "Eu turpis egestas pretium aenean pharetra magna ac.",
  },
  {
    title: "Online Class",
    image: education01,
    description: "Eu turpis egestas pretium aenean pharetra magna ac.",
  },
  {
    title: "Formal Tuition",
    image: education02,
    description: "Eu turpis egestas pretium aenean pharetra magna ac.",
  },
];

export const StatisticsData: StatisticItemProps[] = [
  {
    img: stat01,
    title: "3564+",
    description: "Students Admission",
  },
  {
    img: stat02,
    title: "156+",
    description: "Total No.of Class",
  },
  {
    img: stat03,
    title: "45+",
    description: "No.of Teachers",
  },
  {
    img: stat04,
    title: "8+",
    description: "Years Experience",
  },
];

export const FooterSectionOneData: { title: string; url: string }[] = [
  {
    title: "Online class",
    url: "/",
  },
  {
    title: "Baby care",
    url: "/",
  },
  {
    title: "Shop",
    url: "/",
  },
  {
    title: "Kids Playzone",
    url: "/",
  },
  {
    title: "Nurse",
    url: "/",
  },
] as const;
export type FooterSectionItemType = (typeof FooterSectionOneData)[number];

export const FooterSectiontwoData: FooterSectionItemType[] = [
  {
    title: "About us",
    url: "/",
  },
  {
    title: "Our team",
    url: "/",
  },
  {
    title: "Privacy policy",
    url: "/",
  },
  {
    title: "Contact us",
    url: "/",
  },
  {
    title: "Terms of service",
    url: "/",
  },
];
