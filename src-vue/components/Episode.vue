<template>
  <div class="episode-container">  
    <div class="episode-content">
      <div class="episode-image-wrapper">
        <router-link 
          :to="{ 
            path: `/snipdefine/${trackId}`, 
            state: episodeState 
          }"
        >
          <img class="episodeImage" :src="artworkUrl" :alt="trackName" />
        </router-link>
      </div>
      <div class="episode-details">
        <router-link 
          :to="{ 
            path: `/snipdefine/${trackId}`, 
            state: episodeState 
          }" 
          class="episode-title-link"
        >
          <h3 class="episode-title">{{ trackName }}</h3>
        </router-link>
        <p class="episode-date">{{ releaseDate }}</p>
        <p class="episode-description">{{ description }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'Episode',
  props: {
    collectionName: String,
    artworkUrl: String,
    description: String,
    releaseDate: String,
    episodeUrl: String,
    trackId: String,
    trackName: String
  },
  setup(props) {
    const episodeState = computed(() => ({
      collectionName: props.collectionName,
      artworkUrl: props.artworkUrl,
      description: props.description,
      releaseDate: props.releaseDate,
      episodeUrl: props.episodeUrl,
      trackId: props.trackId,
      trackName: props.trackName
    }))

    return {
      episodeState
    }
  }
}
</script>