<script>
    import ButtonSMod from "$lib/modules/ButtonSMod.svelte";
    import logger from "$lib/utils/logger";

    const {onclick} = $props()

    function register() {
        logger.log("Trying to create account...")
        window.location.href = "/main"
    }
</script>


<div class="reg-mod">
    <div class='title'>
        Create account
    </div>

    <input placeholder="Login"/>
    <input placeholder="Password"/>
    
    <ButtonSMod onclick={register}>
        Create account
    </ButtonSMod>

    <button class="mode-switch text-link" {onclick}>
        Log into your account
    </button>
</div>

<style>
    .reg-mod {
        display: flex;
        flex-direction: column;
        gap: 5rem;

        padding: 0;

        & > .title {
            text-align: center;
        }

        & > input:last-of-type {
            margin-bottom: var(--l);
        }

        & > .mode-switch {
            text-decoration: underline;
            font-size: var(--m);

            text-align: right;

            cursor: pointer;

            &:active {
            }
        }
    }

    input {
        width: 100%;

        
    }
</style>