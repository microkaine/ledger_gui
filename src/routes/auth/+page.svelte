<script lang="ts">
    import LogInMod from "$lib/modules/LogInMod.svelte";
    import RegisterMod from "$lib/modules/RegisterMod.svelte";
    import logger from "$lib/utils/logger";

    let mode = $state<'login' | 'reg'>('login')

    function changeMode(m: 'login' | 'reg') {
        logger.log(`Auth mode changed from ${mode} to ${m}`)
        mode = m
    }
</script>

<div class="auth-page">
    {#if mode == 'login'}
        <LogInMod onclick={()=>changeMode('reg')}/>
    {:else if mode == 'reg'}
        <RegisterMod onclick={()=>changeMode('login')}/>
    {/if}
</div>

<style>
    .auth-page {
        height: 90vh;

        display: flex;
        flex-direction: column;
        justify-content: center;
    }
</style>
