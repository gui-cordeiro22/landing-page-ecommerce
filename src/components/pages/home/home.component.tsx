// Dependencies
import { Fragment, FunctionComponent } from 'react';

// Types
import { HomeProps } from './home.types';

export const Home: FunctionComponent<HomeProps> = ({
    bannerSection,
    productsAndServicesSection,
    highlightsSection,
    geometricDividerSection,
    ourHistorySection,
    footerSection,
}) => {
    return (
        <Fragment>
            {bannerSection}
            {productsAndServicesSection}
            {highlightsSection}
            {geometricDividerSection}
            {ourHistorySection}
            {footerSection}
        </Fragment>
    );
};
