/* eslint-disable import/no-duplicates */
// Dependencies
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const formatDate = (date: string): string => {
    if (!date) {
        return '-';
    }

    const createdDate = new Date(date);

    const formattedDate = format(createdDate, 'dd/MM/yyyy', {
        locale: ptBR,
    });

    return formattedDate;
};
