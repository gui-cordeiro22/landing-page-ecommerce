// Dependencies
import { FunctionComponent, Fragment } from 'react';

// Types
import { ServiceProps } from './service.type';

export const Service: FunctionComponent<ServiceProps> = ({
    bannerSection,
    aboutOurServiceSection,
    carouselSection,
    bookServiceSection,
    specificationsSection,
    footerSection,
}) => {
    return (
        <Fragment>
            {bannerSection}
            {aboutOurServiceSection}
            {carouselSection}
            {bookServiceSection}
            {specificationsSection}
            {footerSection}
        </Fragment>
    );
};
