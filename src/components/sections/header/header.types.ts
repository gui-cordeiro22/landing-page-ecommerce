// Dependencies
import { ReactNode } from 'react';

export type HeaderData = {
    logo: string;
    backgroundImage: string;
};

export type HeaderElement = {
    socialNetworks: ReactNode;
};

export type HeaderProps = HeaderData & HeaderElement;
