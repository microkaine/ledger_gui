<script lang="ts">
    const { vertical = false } = $props()
</script>


{#if vertical}

    <div class='divider-vertical'></div>

{:else}

    <div class='divider-horizontal'></div>

{/if}


<style>
    .divider-vertical {
        width: 0;
        height: 100%;
        border: 1px solid color-mix(in srgb, black 30%, transparent);
    }

    .divider-horizontal {
        width: 100%;
        border: 1px solid color-mix(in srgb, black 30%, transparent);
    }
</style>