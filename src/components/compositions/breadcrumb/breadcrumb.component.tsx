// Dependencies
import { FunctionComponent, useMemo } from 'react';

// Types
import { BreadcrumbProps, BreadcrumbItem } from './breadcrumb.types';

// Styles
import {
    Container,
    ContentWrapper,
    HomeIcon,
    BreadcrumbList,
    BreadcrumbListItem,
    BreadcrumbLink,
    BreadcrumbText,
    ArrowSeparator,
} from './breadcrumb.styles';

export const Breadcrumb: FunctionComponent<BreadcrumbProps> = ({
    icon,
    arrow,
    category,
    categorySlug,
    product,
}) => {
    const breadcrumbItems = useMemo<BreadcrumbItem[]>(() => {
        const items: BreadcrumbItem[] = [];

        if (category) {
            items.push({
                label: category,
                href: product && categorySlug ? `/${categorySlug}` : undefined,
                isActive: !product,
            });
        }

        if (product) {
            items.push({
                label: product,
                isActive: true,
            });
        }

        return items;
    }, [category, categorySlug, product]);

    return (
        <Container>
            <ContentWrapper>
                <BreadcrumbList>
                    <BreadcrumbListItem>
                        <HomeIcon href="/">
                            <img src={icon} alt="Home" />
                        </HomeIcon>
                    </BreadcrumbListItem>

                    {breadcrumbItems.map((item, index) => (
                        <BreadcrumbListItem key={`${item.label}-${index}`}>
                            <ArrowSeparator src={arrow} alt="" />

                            {item.href ? (
                                <BreadcrumbLink href={item.href}>
                                    {item.label}
                                </BreadcrumbLink>
                            ) : (
                                <BreadcrumbText>{item.label}</BreadcrumbText>
                            )}
                        </BreadcrumbListItem>
                    ))}
                </BreadcrumbList>
            </ContentWrapper>
        </Container>
    );
};
