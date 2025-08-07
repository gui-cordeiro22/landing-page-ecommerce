// Utils
import { whatsappBaseUrl } from '../constants';

export const formatWhatsappUrl = (name: string, code?: string) => {
    return `${whatsappBaseUrl}&text=Olá, tudo bem?%0AConheci vocês pelo site e gostaria de fazer uma reserva:%0A- Produto: ${name}%0A- Código do produto: ${
        code || '-'
    }`;
};
