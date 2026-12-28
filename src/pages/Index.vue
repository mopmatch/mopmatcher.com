<template>
  <Layout>
    <div class="home">
      <h1>Welcome to MopMatcher</h1>
      <p>A cleaning-service directory for finding local cleaners.</p>
    </div>
  </Layout>
</template>

<script>
export default {
  metaInfo: {
    title: 'Home'
  }
}
</script>

<style scoped>
.home {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  margin-bottom: 1rem;
  color: #333;
}

p {
  color: #666;
  font-size: 1.1rem;
}
</style>
