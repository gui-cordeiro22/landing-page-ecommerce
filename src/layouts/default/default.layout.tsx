// Dependencies
import { Fragment, FunctionComponent } from 'react';

// Components
import { Footer } from '../../components/sections/footer';
import { SocialNetwork } from '../../components/compositions/social-network';
import { ContactInfo } from '../../components/compositions/contact-info';
import { WhatsappButton } from '../../components/compositions/whatsapp-button';
import { CopyrightInfo } from '../../components/compositions/copyright-info';

// Types
import { DefaultLayoutProps } from './defeault.types';

// Utils
import { data } from './default.data';

export const DefaultLayout: FunctionComponent<DefaultLayoutProps> = ({
    contentPage,
}) => {
    return (
        <Fragment>
            {contentPage}

            <Footer
                footerHeadline={data.footerSectionData.headline}
                networkTitle={data.footerSectionData.networks.title}
                networksComposition={data.footerSectionData.networks.socialNetworks.map(
                    socialNetwork => (
                        <SocialNetwork
                            key={socialNetwork.navigationSource}
                            icon={socialNetwork.iconSource}
                            url={socialNetwork.navigationSource}
                        />
                    ),
                )}
                contactTitle={data.footerSectionData.contacts.title}
                contactInfoComposition={data.footerSectionData.contacts.info.map(
                    info => (
                        <ContactInfo
                            key={info.url}
                            title={info.title}
                            number={info.number}
                            url={info.url}
                        />
                    ),
                )}
                locationTitle={data.footerSectionData.location.title}
                address={data.footerSectionData.location.address}
                locationLinkTitle={data.footerSectionData.location.linkTitle}
                url={data.footerSectionData.location.navigationSource}
                whatsappButtonElement={
                    <WhatsappButton
                        icon={data.footerSectionData.whatsappButton.iconSource}
                        url={
                            data.footerSectionData.whatsappButton
                                .navigationSource
                        }
                    />
                }
            />

            <CopyrightInfo
                copyrightMessage={data.copyrightSectionData.message}
                companyName={data.copyrightSectionData.companyName}
            />
        </Fragment>
    );
};
