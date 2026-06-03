<script lang="ts">
  const { onclick, children } = $props()
</script>

<button {onclick}>
  {@render children()}
</button>

<style scoped>

button {
  width: 100%;
  height: 100%;
  font-size: inherit;

  cursor: pointer;
}
    
</style>

