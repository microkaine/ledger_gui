<script lang="ts">
  import '../app.css'
  import { PUBLIC_DEV_FEATURES } from '$env/static/public';

  let { children } = $props();
</script>

<div class="layout">

  <div class="content-container">
    {@render children()}
  </div>

  {#if PUBLIC_DEV_FEATURES==='true'}
    <nav style='display: flex; gap: var(--m); border: 3px dashed rgba(0,0,0,0.5); padding: 0 var(--s); margin-top: var(--xxl);'>
      <a href='/' class='text-link'>
        Home
      </a>
      <a href='/auth' class='text-link'>
        Auth
      </a>
      <a href='/main' class='text-link'>
        Main
      </a>
      <a href='/trans' class='text-link'>
        Transfer
      </a>

      <span style='color: var(--color-accent); margin-left: auto;'>
        Dev bar
      </span>
    </nav>
  {/if}
</div>

<style>


  .layout {

    width: 100vw;
    height: 100dvh;

    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-columns: 1fr minmax(0, 400rem) 1fr;
    
    position: fixed;
    top: 0;
    left: 0;
    
    transition: none;


    .content-container {
      
      display: flex;
      flex-direction: column;
      justify-content: start;

      grid-column: 2;

      transition: none;
      overflow-y: auto;

      scrollbar-width: none;

      background: var(--color-bg);

      padding: var(--layout-padding);
    }

    nav {
      grid-column: 2;
    }

    
    
  }
</style>
