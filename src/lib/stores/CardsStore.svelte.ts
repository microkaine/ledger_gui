import type { CardNumber } from "$lib/types/card";
import { Card } from "$lib/models/card";

class CardsStore {
    #cards: Card[] = [
        new Card({
            id: 'asdasd',
            amount: 1850, 
            currency: 'RUB', 
            type: 'debt', 
            number: '11111111' as CardNumber,
            date: '1204',
            code: 1234,
            owner: 'DANIIL EBLANENKO'
        })
    ]

    get cards() {
        return this.#cards
    }
    
}

export const cardsStore = new CardsStore()