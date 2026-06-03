import type { CardNumber, CardParams, CardType } from "$lib/types/card"
import type { Currency } from "$lib/types/currency"

export class Card {
    #id: string
    amount: number
    currency: Currency
    type: CardType
    number: CardNumber
    date: string
    code: number
    owner: string

    constructor(p: CardParams) {
        this.#id = p.id
        this.amount = p.amount
        this.currency = p.currency
        this.type = p.type
        this.number = p.number
        this.date = p.date
        this.code = p.code
        this.owner = p.owner
    }

    get id() {
        return this.#id
    }
}