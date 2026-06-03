<script lang="ts">
    import { page } from "$app/state";
    import TransferLine from "$lib/components/TransferLine.svelte";
    import { Currencies } from "$lib/constants/currencies";
    import { Transfer } from "$lib/models/transfer.svelte";
    import CardFullSize from "$lib/modules/CardFullSize.svelte";
    import { cardsStore } from "$lib/stores/CardsStore.svelte";
    import type { TransferParams } from "$lib/types/transfer";
    import { formatCents } from "$lib/utils/formatCents";
    


    const { cards } = cardsStore
    const transfers = $state<Transfer[]>([
        new Transfer({
            id: '12312321', 
            type: 'withNum', 
            from: '345435435345435', 
            to: '11111111', 
            amount: 2350, 
            currency: 'RUB'} as unknown as TransferParams),
        new Transfer({
            id: '123123213', 
            type: 'withNum', 
            from: '11111111', 
            to: '234234324234234', 
            amount: 500, 
            currency: 'RUB'} as unknown as TransferParams),
    ])

    const card = $derived(
        cards.find( x => x.id === page.params.id)
    )
    let currencyComputed = $derived(Currencies[card?.currency ?? 'USD'])
    let amountComputed = $derived(formatCents(card?.amount ?? 0))

</script>




<div class='card-page'>

    <section>
        <span>
            Balance
        </span>
        <section class='balance'>

            <section class='money-chip'>
                <span class="currency">
                    {currencyComputed}
                </span>

                <span class="amount">
                    {amountComputed}
                </span>
            </section>

        </section>
    </section>

    <section class='details'>
        <span>
            Details
        </span>

        <section class='card-info'>
            <div class='card'>
                <CardFullSize card={card}/>
            </div>
        </section>
    </section>

    <section class='history'>
        <span>
            Transfers history
        </span>

        <section class='transfers-list'>
            
            {#each transfers as tsfr (tsfr.id)}
                <div class='transfer'>
                    <TransferLine transfer={tsfr} me={card!.number}/>
                </div>
            {/each}

        </section>
    </section>

</div>




<style>

    .card-page {
        display: flex;
        flex-direction: column;
        gap: calc(var(--xl) * 2);

        width: 100%;
        height: 100%;

        .balance {
            display: flex;
            align-items: center;
            flex-direction: column;

            & > .money-chip {
                display: flex;
                flex: 1;
                justify-content: start;
                align-items: center;

                padding-left: var(--m);

                & > .currency {
                    font-size: 40rem;
                    padding: 0 var(--m) 0 0;
                    color: var(--color-gray1);
                }

                & > .amount {
                    overflow: hidden;
                    font-size: 40rem;
                    
                }
            }

            
        }

        & > section {
            display: flex;
            flex-direction: column;
            gap: var(--s);

            &.details {
                .card-info {
                    display: flex;
                    width: 100%;
                    justify-content: center;

                    .card {
                        flex: 1;
                        max-width: 500rem;
                        min-width: 20dvw;
                    }
                }
            }

            &.history {
                display: flex;
                flex-direction: column;
                width: 100%;

                .transfers-list {
                    display: flex;
                    flex-direction: column;
                    align-items: center;

                    width: 100%;

                    flex: 1;

                    .transfer {
                        width: 100%;
                        max-width: 500rem;
                        min-width: 20dvw;


                        padding: var(--l);

                        border-width: 0 1px 1px 1px;
                        border-style: solid;
                        border-color: var(--color-dark);
                        
                        &:first-child {
                            border-top: 1px solid var(--color-dark);
                        }
                    }
                }
            }


        }

    }


</style>