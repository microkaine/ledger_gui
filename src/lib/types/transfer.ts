import type { CardNumber } from "./card"
import type { Currency } from "./currency"

// $lib/types/transfer.ts
export type TransferType = {
    code: 'ownCards'
    name: 'Between own cards'
} | {
    code: 'withNum'
    name: 'With number'
}

export type TransferParams = {
    id: string
    type: TransferType
    from: CardNumber
    to: CardNumber
    amount: number
    currency: Currency
}

export type TransferStatus = 'SUCCESS' | 'PENDING' | 'FAIL' | 'CREATED'