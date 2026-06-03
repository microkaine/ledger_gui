<script lang="ts">
    import Dropdown from "$lib/components/Dropdown.svelte";
    import { transferStore } from "$lib/stores/TransferStore.svelte";
    import { cardsStore } from "$lib/stores/CardsStore.svelte";
    import type { CardNumber } from "$lib/types/card";
    import type { TransferParams } from "$lib/types/transfer";
    import { TRANSFER_TYPES } from "$lib/constants/transfer";
    import { Transfer } from "$lib/models/transfer.svelte";
    import ProcessingScreenMod from "$lib/modules/ProcessingScreenMod.svelte";

    const { cards } = cardsStore


    let source = $state<{number: CardNumber} | null>(null),
        target = $state<{number: CardNumber} | null>(null),
        amount = $state<number | null>(null),
        type = $state<{name: string, code: string} | null>(null)

    let submitted = $state(false)

    
    let transfer = $derived({
        type: type,
        from: source?.number,
        to: target?.number,
        amount: amount,
    })


    function submit() {
        
        transferStore.setTransfer(new Transfer((transfer as unknown) as TransferParams))
        submitted = true
        console.log(submitted)
    }


</script>



<div class="trans-page">

    {#if submitted === false}

        <div class='scrollable-content'>
            <section>
                <span>
                    Type of transfer
                </span>

                <Dropdown 
                    options={TRANSFER_TYPES}
                    keyField='code'
                    showField='name'
                    bind:value={type}

                    placeholder='Select the type'
                />
                
            </section>

            <section>
                <span>
                    From
                </span>
                <Dropdown 
                    options={cards}
                    showField='number'
                    keyField='number'
                    bind:value={source}

                    placeholder='Select the source'
                />
            </section>

            <section>
                <span>
                    To
                </span>
                
                {#if transfer.type?.code === 'withNum'}

                    <input
                        bind:value={amount}

                        placeholder="Card number"
                    >

                {:else}

                    <Dropdown 
                    options={cards}
                    showField='number'
                    keyField='number'
                    bind:value={target}
                    placeholder='Select the target'
                    />

                {/if}
                
            </section>


            <section>
                <span>
                    How much
                </span>

                <input type="number">

                <span>
                    Card balance: {123}
                </span>

            </section>
        </div>

        <div class='button-wrapper'>
            <button class='submit' onclick={submit}>
                Submit
            </button>
        </div>


    {:else}

        <div class='scrollable-content'>
            <ProcessingScreenMod/>
        </div>

    
    {/if}
    
</div>



<style>
.trans-page {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;

    height: 100%; 
    max-height: 100%;
    overflow: hidden;


    
    .scrollable-content {
        display: flex;
        flex-direction: column;
        gap: var(--xl);

        overflow-y: auto;
        scrollbar-width: none;

        section {

            & > input {
                width: 100%; 
                padding: 5vh;
                text-align: center;
            }
        }
    }

    .button-wrapper {
        width: 100%;

        button {
            width: 100%;
            height: 5vh;
            padding: 5vh;
        }
    }

}
</style>