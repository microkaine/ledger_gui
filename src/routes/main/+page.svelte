<script lang="ts">
    import AccCard from "$lib/components/AccCard.svelte";
    import HorizontalSlider from "$lib/components/HorizontalSlider.svelte";
    import { cardsStore } from "$lib/stores/CardsStore.svelte";
    import plus from "$lib/assets/plus.svg";

    const { cards } = cardsStore

</script>

<div class='main-page'>

    <div class='cards-and-plus'>
        <span class='title'>
            Cards
        </span>

        <a href='/create/card'>
            <div class='plus-wrapper'>
                <img src={plus} alt='+'/>
            </div>
        </a>

    </div>
    <div style="margin-left: calc(var(--layout-padding) * -1); margin-bottom: var(--xxl); width: calc(100% + var(--layout-padding) * 2)">
        <HorizontalSlider sidePadding='20rem' gap="var(--xxl)">
            {#each cards as card (card.number)}
                <a href='/card/{card.id}'>
                    <AccCard 
                        amount={card.amount} 
                        cardNumber={card.number} 
                        cardType={card.type}
                        currency={card.currency}
                    />
                </a>
                
            {/each}
        </HorizontalSlider>
    </div>

    <span>
        Operations
    </span>
    <a href='/trans'>
        <button>
            Transfer cash ->
        </button>
    </a>

</div>


<style>

    .main-page {

        display: flex;
        flex-direction: column;
        justify-content: start;
        gap: var(--xs);


        color: var(--text-color-dim);

        
        .cards-and-plus {
            display: flex;
            align-items: stretch;
            justify-content: space-between;

            .title {
                align-self: stretch;
            }

            .plus-wrapper {
                display: flex;
                align-items: center;

                height: 100%;
                aspect-ratio: 1;
                scale: 1.2;

                img {
                    height: 100%;
                    shape-rendering: crispEdges;
                    object-fit: contain;
                }
            }
        }
    }

    button {
        width: 100%;
    }
</style>

