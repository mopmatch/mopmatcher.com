<template>
  <div class="layout">
    <header class="header">
      <strong>MopMatcher</strong>
    </header>
    <slot />
    <footer class="footer">
      <small>© {{ new Date().getFullYear() }} MopMatcher</small>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'DefaultLayout'
}
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  padding: 1rem 2rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
}

.footer {
  margin-top: auto;
  padding: 1rem 2rem;
  text-align: center;
  background-color: #f8f9fa;
  border-top: 1px solid #dee2e6;
}
</style>
