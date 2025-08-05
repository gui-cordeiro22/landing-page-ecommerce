// Dependencies
import { FunctionComponent } from 'react';

// Types
import { SocialNetworkProps } from './social-network.types';

// Styles
import { Icon } from './social-network.styles';

export const SocialNetwork: FunctionComponent<SocialNetworkProps> = ({
    icon,
    url,
}) => {
    return (
        <a href={url} target="_blank" rel="noreferrer">
            <Icon src={icon} />
        </a>
    );
};
