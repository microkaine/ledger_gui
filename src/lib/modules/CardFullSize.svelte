<script lang="ts">
    import Divider from "$lib/components/Divider.svelte";
    import type { Card } from "$lib/models/card";
    import { copy } from "$lib/utils/copy";
    import ButtonSMod from "./ButtonSMod.svelte";


interface IProps {
    card?: Card
}

const { card }: IProps = $props()

let blured = $state(true)



</script>



<div class='card-fullsize'>

    <section class="content-wrapper {blured ? 'blured' : ''}">

        <section>
            <span class='title'>card number:</span>
            <span class='number'>
                {card!.number}

                <section class="btn-wrapper {blured ? 'hidden' : ''}">
                    <ButtonSMod onclick={() => copy(card!.number)}>
                        Copy
                    </ButtonSMod>
                </section>
            </span>
        </section>

        <Divider/>

        <section class='date-and-code'>
            <section>
                <span class='title'>
                    date:
                </span>
                <section class='date'>
                    {
                        card!.date[0] + card!.date[1]
                        + 
                        '/'
                        +
                        card!.date[2] + card!.date[3]
                    
                    }
                </section>
            </section>

            <section class='code-wrapper'>
                <section>
                    <span class='title'>
                        CVV:
                    </span>

                    <section class='code-and-button'>
                        <section class='code'>
                            {card!.code}
                        </section>

                        <section class="btn-wrapper {blured ? 'hidden' : ''}">
                            <ButtonSMod onclick={() => copy(card!.code.toString())}>
                                Copy
                            </ButtonSMod>
                        </section>

                    </section>
                </section>
            </section>

        </section>

        <Divider/>

        <section>
            <span class='title'>owner:</span>
            <span class='number'>
                {card!.owner}

                <section class="btn-wrapper {blured ? 'hidden' : ''}">
                    <ButtonSMod onclick={() => copy(card!.owner)}>
                        Copy
                    </ButtonSMod>
                </section>
            </span>
        </section>

    </section>

    <section class="show-btn {blured ? '' : 'hidden'}">
        <ButtonSMod onclick={() => blured = false}>
            Show
        </ButtonSMod>
    </section>
</div>



<style>
.card-fullsize {
    position: relative;


    border: 1px solid var(--color-dark);

    & > .content-wrapper {
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        width: 100%;
        aspect-ratio: 1.5;

        padding: var(--s) var(--xl) var(--xl) var(--xl);

        transition: all 0.1s ease;

        &.blured {
            filter: blur(5px);
            user-select: none;
        }

        .btn-wrapper {
            transition: all 0.1s ease;

            &.hidden {
                opacity: 0;
                user-select: none;
                pointer-events: none;
            }
        }
    }


    .title {
        font-size: var(--l);
        color: var(--color-gray1)
    }

    .number {
        display: flex;
        align-items: center;
        justify-content: space-between;

    }

    .date-and-code {
        display: flex;
        justify-content: space-between;

        .code-wrapper {
            display: flex;

            .code-and-button {
                display: flex;
                gap: var(--xl);
            }
        }

        .date, .code {
        }
    }

    .show-btn {
        position: absolute;
        top: 50%;
        left: 50%;

        width: 50%;
        height: 15%;

        transform: translate(-50%, -50%);

        &.hidden {
            display: none;
        }
    }
}
</style>