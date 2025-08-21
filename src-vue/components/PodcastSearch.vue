<template>
  <div class="podcast-search-container">  
    <div class="app-header">
      <router-link to="/snips" class="button fancy-button">
        My Snips
      </router-link>
    </div>

    <div class="search-form-wrapper">
      <form @submit.prevent="handleSubmit" class="search-form">
        <div class="search-input-group">        
          <label for="name">Podcast Search</label>
          <input 
            id="name" 
            type="text" 
            v-model="searchTerm" 
            placeholder="Enter podcast name..."
            class="search-input"
          />
        </div>
        <button class="button search-button" type="submit">Search</button>
      </form>
      
      <div v-if="error" class="error-message">{{ error }}</div>
      
      <div v-if="resultCount > 0" class="results-summary">
        <span class="results-count">{{ resultCount }}</span> podcast{{ resultCount !== '1' ? 's' : '' }} found
      </div>
    </div>

    <div class="podcasts-grid">
      <Podcast
        v-for="podcast in podcasts"
        :key="podcast.collectionId"
        :collection-name="podcast.collectionName"
        :artwork-url="podcast.artworkUrl600"
        :artist-name="podcast.artistName"
        :collection-id="podcast.collectionId"
      />
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import Podcast from './Podcast.vue'

export default {
  name: 'PodcastSearch',
  components: {
    Podcast
  },
  setup() {
    const searchTerm = ref('')
    const podcasts = ref([])
    const error = ref('')
    const resultCount = ref('0')

    const basePodcastURL = "https://itunes.apple.com/search?media=podcast&entity=podcast&term="

    const handleSubmit = () => {
      getPodcasts()
    }

    const getPodcasts = async () => {
      try {
        const URL = encodeURI(basePodcastURL + searchTerm.value)
        const response = await fetch(URL)
        const data = await response.json()
        
        console.log(data.results)
        podcasts.value = data.results
        resultCount.value = data.resultCount
        error.value = ''
      } catch (err) {
        console.error('Error fetching podcasts:', err)
        error.value = 'Failed to fetch podcasts. Please try again.'
        podcasts.value = []
        resultCount.value = '0'
      }
    }

    return {
      searchTerm,
      podcasts,
      error,
      resultCount,
      handleSubmit
    }
  }
}
</script>