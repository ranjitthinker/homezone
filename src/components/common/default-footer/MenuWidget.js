"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import apiService from "@/utils/api/apiService";

const MenuWidget = () => {
  const [customPages, setCustomPages] = useState([]);

  useEffect(() => {
    let mounted = true;
    apiService
      .get("/pages")
      .then((res) => {
        if (!mounted) return;
        const pages = res?.data?.data || [];
        const extras = pages.filter(
          (p) => p?.is_active && p?.page_type === "custom" && p?.slug
        );
        setCustomPages(extras);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const menuSections = [
    {
      title: "Property Categories",
      links: [
        { label: "Residential Properties", href: "/properties/residential" },
        { label: "Commercial Properties", href: "/properties/commercial" },
        { label: "All Properties", href: "/properties" },
      ],
    },
    {
      title: "Quick Links",
      links: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Residential", href: "/properties/residential" },
        { label: "Commercial", href: "/properties/commercial" },
        { label: "Blog & Insights", href: "/blog" },
        { label: "EMI Calculator", href: "/calculator" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Discover & Support",
      links: [
        { label: "Browse Properties", href: "/properties" },
        ...customPages.map((p) => ({
          label: p.title,
          href: p.frontend_path || `/${p.slug}`,
        })),
        { label: "Head Office & Support", href: "/contact" },
      ],
    },
  ];

  return (
    <>
      {menuSections.map((section, index) => (
        <div className="col-auto" key={index}>
          <div className="link-style1 mb-3">
            <h6 className="text-white mb25">{section.title}</h6>
            <ul className="ps-0">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </>
  );
};

export default MenuWidget;
