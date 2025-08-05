export type BreadcrumbItem = {
    label: string;
    href?: string;
    isActive?: boolean;
};

export type BreadcrumbData = {
    icon: string;
    arrow: string;
    category: string;
    categorySlug?: string;
    product?: string;
};

export type BreadcrumbProps = BreadcrumbData;
