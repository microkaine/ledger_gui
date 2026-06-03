<script lang='ts'>
    import Loader from "$lib/components/Loader.svelte";
    import { onMount } from "svelte";

    let loading = $state(true)

    onMount(() => {
        setTimeout(() => loading = false, 2000)
    })

</script>


<div class='transfer-processing'>

    {#if loading}

        <span class='title'>
            Processing transfer...
        </span>

        <Loader color='var(--text-color)' size='60rem'/>

    {:else}

        <span 
            class='title'
            style:font-size='var(--xxl)'
        >
            Success ✔️
        </span>

        <a href='/main' style:width='100%'>
            <button>
                Home
            </button>
        </a>

    {/if}

</div>



<style>
    .transfer-processing {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: var(--xxl);

        width: 100%;
        height: 100%;

        .title {
            font-size: var(--xxl);
        }

    }
</style>