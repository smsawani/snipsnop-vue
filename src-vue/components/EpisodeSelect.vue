<template>
  <div class="episodes-page-container"> 
    <div class="episodes-header">
      <h1>{{ collectionName }}</h1>
      <h2>{{ artistName }}</h2>
    </div>

    <div class="episodes-list">
      <Episode
        v-for="episode in episodesSliced"
        :key="episode.trackId"
        :collection-name="episode.collectionName"
        :artwork-url="episode.artworkUrl160"
        :description="episode.description"
        :release-date="episode.releaseDate"
        :track-id="episode.trackId"
        :track-name="episode.trackName"
        :episode-url="episode.episodeUrl"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import Episode from './Episode.vue'

export default {
  name: 'EpisodeSelect',
  components: {
    Episode
  },
  setup() {
    const route = useRoute()
    const episodes = ref([])
    
    const collectionId = computed(() => route.params.collectionId)
    const artistName = ref('')
    const collectionName = ref('')

    // In Vue Router 4, we need to handle state differently
    // For now, we'll get the podcast info from the route query or handle it differently
    if (history.state && history.state.artistName) {
      artistName.value = history.state.artistName
      collectionName.value = history.state.collectionName
    }

    const baseEpisodesURL = "https://itunes.apple.com/lookup?id="
    const endingEpisodesURL = "&country=US&media=podcast&entity=podcastEpisode&limit=100"

    const episodesSliced = computed(() => episodes.value.slice(1))

    const getEpisodes = async () => {
      try {
        const URL = encodeURI(baseEpisodesURL + collectionId.value + endingEpisodesURL)
        const response = await fetch(URL)
        const data = await response.json()
        
        console.log(data.results)
        episodes.value = data.results
      } catch (error) {
        console.error('Error fetching episodes:', error)
      }
    }

    onMounted(() => {
      if (collectionId.value) {
        getEpisodes()
      }
    })

    return {
      episodes,
      episodesSliced,
      artistName,
      collectionName
    }
  }
}
</script>