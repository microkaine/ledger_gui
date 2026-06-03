<script lang="ts">
  import ButtonSMod from "$lib/modules/ButtonSMod.svelte";
</script>
  

  <div class='main-page'>
    <span class="title">
      Not authorized 💀
    </span>

    <div class="button-area">
      <a href="/auth">
        <ButtonSMod>Auth</ButtonSMod>
      </a>
    </div>
  </div>

<style lang="scss" scoped>

.main-page {
  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 40vh;

  .title {
    width: max-content;

    text-align: center;
    padding: var(--s);

    background: var(--color-red);
  }

  .button-area {
    width: 100%;
  }
}


  

</style>