# subscriptions ownership

Provider-specific subscription scraping scripts. background/src/08-subscriptions.js orchestrates their windows and requests. Dashboard subscription settings and Landing/Finance share the existing data model. Keep scraping isolated from UI; preserve manual data and billing URLs. Avoid broad navigation/focus changes from background sync.
