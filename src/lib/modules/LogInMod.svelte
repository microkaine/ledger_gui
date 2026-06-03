<script>
    import ButtonSMod from "$lib/modules/ButtonSMod.svelte";
    import logger from "$lib/utils/logger";

    const {onclick} = $props()

    function login() {
        logger.log("Trying to log in...")
        window.location.href = "/main"
    }
</script>


<div class="login-mod">
    <div class='title'>
        Enter your account
    </div>

    <input placeholder="Login"/>
    <input placeholder="Password"/>
    
    <ButtonSMod onclick={login}>
        Log in
    </ButtonSMod>

    <button class="mode-switch text-link" {onclick}>
        Register new account
    </button>
</div>

<style>
    .login-mod {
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