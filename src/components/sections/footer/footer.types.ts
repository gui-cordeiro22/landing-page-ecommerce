// Dependencies
import { ReactNode } from 'react';

export type FooterData = {
    footerHeadline?: string;
    networkTitle?: string;
    contactTitle?: string;
    locationTitle?: string;
    address?: string[];
    locationLinkTitle?: string;
    url?: string;
};

export type FooterElement = {
    networksComposition: ReactNode;
    contactInfoComposition: ReactNode;
    whatsappButtonElement: ReactNode;
};

export type FooterProps = FooterData & FooterElement;
