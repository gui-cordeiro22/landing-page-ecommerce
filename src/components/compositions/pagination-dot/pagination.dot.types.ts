export type PaginationDotData = {
    isSelected: boolean;
    variant?: string;
};

export type PaginationDotAction = {
    handleClick: () => void;
};

export type PaginationDotProps = PaginationDotData & PaginationDotAction;
