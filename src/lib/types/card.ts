import type { Currency } from "./currency"

export type CardType = 'debt' | 'credit'
export type CardNumber = string

export type CardParams = {
    id: string
    amount: number
    currency: Currency
    type: CardType
    number: CardNumber
    date: string
    code: number
    owner: string
}



