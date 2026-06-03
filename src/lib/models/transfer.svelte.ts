import type { CardNumber } from "$lib/types/card"
import type { Currency } from "$lib/types/currency"
import type { TransferParams, TransferStatus, TransferType } from "$lib/types/transfer"

export class Transfer {
    #id: string
    type: TransferType
    from: CardNumber
    to: CardNumber
    amount: number
    currency: Currency
    status: TransferStatus = $state('CREATED') 

    constructor(p: TransferParams) {
        this.#id = p.id
        this.type = p.type
        this.from = p.from
        this.to = p.to
        this.amount = p.amount
        this.currency = p.currency
    }

    get id() {
        return this.#id
    }
}