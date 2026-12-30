"use client";

import { usePathname } from "next/navigation";
import { CatalogSearch } from "../CatalogSearch/CatalogSearch";

export const NavbarSearch = () => {
    const pathname = usePathname();

    if (pathname === "/") {
        return null;
    }

    return <CatalogSearch compact inputId="navbar-catalog-query" />;
};
