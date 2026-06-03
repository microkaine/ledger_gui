<script lang="ts">
	import { onMount } from 'svelte';
    import { circInOut } from 'svelte/easing';
    import { slide } from 'svelte/transition';

	interface IProps {
		options: any[], 
		placeholder?: string,
		height?: string,
		width?: string, 
		fontSize?: string,
		showField: string,
		keyField: string,
		value: any,
	}

	let { 
		options = [{name: 'Option 1'}], 
		placeholder = 'Select an option',
		height = '10vh',
		width = '100%', 
		fontSize = '', 
		showField = 'name',
		keyField = 'id',
		value = $bindable(),
	}: IProps = $props();
	
	let isOpen = $state(false);
	let selectedValue = $derived(
		value || { [showField]: placeholder }
	);

	let container: HTMLElement;

	onMount(() => {
		const handleOutsideClick = (e: MouseEvent) => {
			if (container && !container.contains(e.target as Node)) {
				isOpen = false;
			}
		};

		document.addEventListener('click', handleOutsideClick);
		
		return () => {
			document.removeEventListener('click', handleOutsideClick);
		};
	});

	

	function selectOption(key: string) {
		value = options.find(x => x[keyField] === key);
		isOpen = false;
	}
</script>

<div 
	bind:this={container!} 
	class="custom-select" 
	style="--select-height: {height}; --select-width: {width};"

>

	<button 
		type="button" 
		class="selected-value {isOpen ? 'while-open' : ''} {selectedValue[showField] === placeholder ? 'empty' : ''}"
        

		onclick={() => isOpen = !isOpen}
	>
		<div 
			class='content'
			style="font-size: {fontSize};"
		>
			{#if selectedValue[showField] === placeholder}
				<span class='bracket'>
					
				</span>
					{placeholder}
				<span class='bracket'>
					
				</span>
			

				{:else} 
					{selectedValue[showField]}

			{/if}
		</div>
	</button>

	{#if isOpen}
		<ul 
			class="options-list"
			transition:slide={{duration: 200, easing: circInOut}}
		>
			{#each options as opt, index (opt[keyField] || index)}
				<li>
					<button 
						type="button" 
						class="option-item" 
						style="font-size: {fontSize};"
						onclick={() => selectOption(opt[keyField])}
					>
						{opt[showField]}
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.custom-select {
		position: relative;
		width: var(--select-width);
        height: var(--select-height);

		& > button {
			display: flex;
			justify-content: center;
			padding: 0;
			border: none;


			&:active {
				scale: 1;
				color: inherit;
			}

			&:focus {
			} 

			&.empty {
				
				.content {
					justify-content: space-between;
					color: var(--color-gray1);

					& > .bracket {
						font-size: calc(var(--select-height) - (var(--s) * 3));
					}
				}
			}

			& > .content {
				display: flex;
				justify-content: center;
				align-items: center;

				width: 100%;

				border-color: var(--color-gray2);
				border-width: 1rem;

				& > span {
					color: var(--color-gray1);
				}
			}

			&.while-open {
				& > .content {
					gap: 5rem;
				}
			}
		}
	}

	.selected-value {
		width: var(--select-width);
        height: var(--select-height);
		display: flex;
		align-items: center;
        justify-content: center;
		background: none;
		cursor: pointer;

		& > .content {
			border-style: solid;
			height: 100%;
		}

	}

	.options-list {
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		margin: 0;
		padding: 0;
		list-style: none;
		z-index: 50;
		max-height: var(--select-height) * 3;
		overflow-y: auto;

        box-shadow: 0 30rem 50rem 0 rgba(0,0,0,0.5);

		transition: all 1s linear;
	}

	/* Твоя кастомная высота опций */
	.option-item {
		width: var(--select-width);
        height: var(--select-height);
		display: flex;
		align-items: center;
        justify-content: center;
		border: none;
		background: var(--color-bg);
		cursor: pointer;
	}

	.option-item:hover {
		background: var(--color-bg);
		color: black;
	}
</style>