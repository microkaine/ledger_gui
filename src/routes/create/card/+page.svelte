<script>
    import Dropdown from "$lib/components/Dropdown.svelte";

</script>
<div class='card-create-page'>

    <span class='title'>
        Create new card
    </span>

    <section class='datafields'>
        <Dropdown
            placeholder="Type"
            height="calc(var(--xl) * 2)"
            
        />
        <input placeholder="Currency"/>
    </section>
    

</div>

<!--
    amount: number
    *currency: Currency
    *type: CardType
    number: CardNumber
    date: string
    code: number
    owner: string
-->

<style>
    .card-create-page {
        display: flex;
        flex-direction: column;
        justify-items: stretch;

        gap: var(--m);

        width: 100%;
        min-height: 2000px;

        scrollbar-width: thin;

        .title {
            position: sticky;
            top: calc(var(--xl) * -1);
            z-index: 1;

            width: 100%;
            text-align: center;

            background: var(--color-bg);
        }

        .datafields {
            display: flex;
            flex-direction: column;

            gap: var(--m)
        }
    }
</style>