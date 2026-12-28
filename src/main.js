// This is the main.js file. Import global CSS and scripts here.
// The Client API can be used here. Learn more: gridsome.org/docs/client-api

import DefaultLayout from '~/layouts/Default.vue'

export default function (Vue, { router, head, isClient }) {
  // Set default layout as a global component
  Vue.component('Layout', DefaultLayout)

  // Initialize Vercel Speed Insights
  if (isClient) {
    // Initialize queue for Speed Insights
    window.si = window.si || function() {
      (window.siq = window.siq || []).push(arguments)
    }

    // Load Speed Insights script
    const script = document.createElement('script')
    script.src = '/_vercel/speed-insights/script.js'
    script.defer = true
    script.dataset.sdkn = '@vercel/speed-insights/gridsome'
    script.dataset.sdkv = '2.1.1'
    
    // Set initial route
    if (router && router.currentRoute) {
      script.dataset.route = router.currentRoute.path
    }

    script.onerror = function() {
      console.log('[Vercel Speed Insights] Failed to load script. Please check if any content blockers are enabled.')
    }

    document.head.appendChild(script)

    // Track route changes
    if (router) {
      router.afterEach(function(to) {
        if (script.dataset) {
          script.dataset.route = to.path
        }
      })
    }
  }
}
