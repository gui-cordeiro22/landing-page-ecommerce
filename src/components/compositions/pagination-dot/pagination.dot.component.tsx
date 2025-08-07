// Dependencies
import { FunctionComponent } from 'react';

// Types
import { PaginationDotProps } from './pagination.dot.types';

// Styles
import { DotElement } from './pagination.dot.styles';

export const PaginationDot: FunctionComponent<PaginationDotProps> = ({
    isSelected,
    variant,
    handleClick,
}) => {
    return (
        <DotElement
            onClick={handleClick}
            isSelected={isSelected}
            variant={variant}
        />
    );
};
