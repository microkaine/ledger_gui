<script lang="ts">
    let { size = "60rem", color = 'black' } = $props();
</script>

<div 
    class="loader" 
    style:--size={size}
    style:--color={color}

>
</div>

<style>
.loader {
        width: var(--size);
        height: calc(var(--size) * 0.46);
        position: relative;
        display: inline-block;
    }

    .loader:before {
        content: "";
        position: absolute;
        border-radius: var(--size);

        box-shadow: 0 0 0 calc(var(--size) * 0.046) inset var(--color);
        
        animation: l3 1s infinite alternate;
    }

    @keyframes l3 {
        0% {
            inset: 0 calc(var(--size) * 0.54) 0 0;
        }
        50% {
            inset: 0 0 0 0;
        }
        100% {
            inset: 0 0 0 calc(var(--size) * 0.54);
        }
    }
</style>