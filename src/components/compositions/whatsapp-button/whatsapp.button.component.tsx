// Dependencies
import { FunctionComponent } from 'react';

// Types
import { WhatsappButtonProps } from './whatsapp.button.types';

// Styles
import { Button } from './whatsapp.button.styles';

export const WhatsappButton: FunctionComponent<WhatsappButtonProps> = ({
    icon,
    url,
}) => {
    return (
        <Button href={url} target="_blank" rel="noreferrer">
            <img src={icon} />
        </Button>
    );
};
