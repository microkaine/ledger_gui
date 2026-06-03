<script lang='ts'>
    import type { Snippet } from "svelte";


    interface IProps {
        sidePadding?: string,
        gap?: string, 
        scrollbar?: boolean,
        children: Snippet,
    }
    
    const { sidePadding, gap, scrollbar, children }: IProps = $props();

    let scrollContainer: HTMLDivElement;

    function handleWheel(e: WheelEvent) {
        if (e.deltaX !== 0) return

        e.preventDefault()

        scrollContainer.scrollLeft += e.deltaY
    }
</script>

<div 
    class='horizontal-slider' 
    style='
        padding-left: {sidePadding}; 
        padding-right: {sidePadding}; 
        gap: {gap}; 
        scrollbar-width: {scrollbar ? 'auto' : 'none'}; 
        -ms-overflow-style: {scrollbar ? 'auto' : 'none'};'
    onwheel={handleWheel}
    bind:this={scrollContainer}
>
    {@render children()}
</div>

<style>
    .horizontal-slider {
        display: flex;

        overflow-x: auto;
        overflow-y: hidden;

        padding: 3px 3px;

        scrollbar-width: none;
        -ms-overflow-style: none;
    }
</style>