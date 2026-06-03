import { Transfer } from "$lib/models/transfer.svelte";



class TransferStore {
    #currentTransfer: Transfer | null = $state(null) 

    
    getTransfer() {
        return this.#currentTransfer
    }

    setTransfer(t: Transfer) {
        this.#currentTransfer = t
    }
}

export const transferStore = new TransferStore()