<script lang="ts">
    import type { CardType } from "$lib/types/card";
    import type { Currency } from "$lib/types/currency";
    import { Currencies } from "$lib/constants/currencies";
    import { formatCents } from "$lib/utils/formatCents";

    interface IProps {
        amount?: number 
        cardNumber?: string 
        currency?: Currency
        cardType?: CardType
    }

    const {
        amount = 0, 
        cardNumber = '0000', 
        currency = 'USD', 
        cardType = 'debt'
    }: IProps = $props();

    // amount to dollars and cents format
    let amountComputed = $derived(formatCents(amount))

    
    let amountWidthComputed = $derived.by(() => {
        return (100 / amountComputed.toString().length + 2)
    })

    // Currency to sign formatter
    let currencyComputed = $derived.by(() => {
        let sign

        sign = Currencies[currency as Currency]

        return sign ?? '$'
    })

    // Card width multiplier to grow card horizontally with money amount length
    let cardWidthMPComputed = $derived.by(() => {
        let mp = Math.round(amount.toString().length / 3);

        
        if (mp === 0) mp = 1;
        else {
            mp = mp * 0.3;
        }

        if (mp < 1) mp = 1;

        return mp
    })


</script>

<div class='acc-box'>


    <div class='box-itself' style="width: calc((var(--xxl) * 8) * {cardWidthMPComputed});">

        <div class='money-chip'>
            <div class="currency" style:font-size='clamp(12rem, {amountWidthComputed * 1.2 + 'cqi'}, calc(var(--xl) * 1.1))'>
                {currencyComputed}
            </div>

            <div class="amount" style:font-size='clamp(10rem, {amountWidthComputed + 'cqi'}, var(--xl))'>
                {amountComputed}
            </div>
        </div>


        <span class='card-type'>
            {cardType} card
        </span>


        <span class='card-number'>
            {cardNumber}
        </span>
    </div>

</div>

<style>
    .acc-box {
    
        & > .box-itself {
            display: flex;
            flex-direction: column;

            width: calc(var(--xxl) * 8);
            height: calc(var(--xxl) * 8);

            border: 1px solid var(--color-gray1);

            & > .money-chip {
                display: flex;
                flex: 1;
                justify-content: start;
                align-items: center;

                container-type: inline-size;
                padding-left: var(--m);

                & > .currency {
                    padding: 0 3cqi 0 0;
                    color: var(--color-gray1);
                }

                & > .amount {
                    overflow: hidden;
                    font-size: var(--xxl);
                    
                }
            }

            & > .card-type {

                text-align: center;

                padding: var(--l) 0 0 0;


                color: rgba(0,0,0,0.5);
            }

            & > .card-number {
                text-align: center;

                color: rgba(0,0,0,0.5);
            }

            
        }
    }

    
</style>