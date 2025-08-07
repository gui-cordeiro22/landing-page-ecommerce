// Dependencies
import { Fragment, FunctionComponent, PropsWithChildren } from 'react';

export const DefaultLayout: FunctionComponent<PropsWithChildren> = ({
    children,
}) => {
    return <Fragment>{children}</Fragment>;
};
