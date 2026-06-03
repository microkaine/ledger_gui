<script lang="ts">
    import { Currencies } from "$lib/constants/currencies";
    import type { Transfer } from "$lib/models/transfer.svelte";
    import type { CardNumber } from "$lib/types/card";
    import { formatCents } from "$lib/utils/formatCents";


    interface IProps {
        transfer: Transfer
        me: CardNumber
    }

    const { transfer, me }: IProps = $props()
    let currencyComputed = $derived(Currencies[transfer.currency])
    let amountComputed = $derived(formatCents(transfer.amount))


</script>




<div class="transfer-line">
    {#if transfer!.from !== me}
        <div class='relation'>
            {'*' + transfer!.from.slice(-4)}
            -> You
        </div>
    {:else}
        <div class='relation'>
            You
            ->
            {'*' + transfer!.to.slice(-4)}
        </div>
    {/if}

    {currencyComputed} {amountComputed}

</div>

<style>
    .transfer-line {
        display: flex;
        justify-content: space-between;

        width: 100%;
    }
</style>