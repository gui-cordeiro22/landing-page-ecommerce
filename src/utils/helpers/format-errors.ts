// Dependencies
import axios from 'axios';

export const formatErrors = (error: any): string => {
    const isAxiosError = axios.isAxiosError(error);

    if (isAxiosError) {
        return error.response?.data?.message ?? error.message;
    }

    return (error as Error).message;
};
