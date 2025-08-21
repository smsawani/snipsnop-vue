<template>
  <div class="podcast-card">  
    <router-link 
      :to="{ 
        path: `/episodes/${collectionId}`, 
        state: podcastState 
      }" 
      class="podcast-link"
    >
      <div class="podcast-image-wrapper">
        <img class="podcastImage" :src="artworkUrl" :alt="collectionName" />
      </div>
      <div class="podcast-info">
        <h3 class="podcast-title">{{ collectionName }}</h3>
        <p class="podcast-artist">{{ artistName }}</p>
      </div>
    </router-link>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'Podcast',
  props: {
    collectionId: String,
    collectionName: String,
    artworkUrl: String,
    artistName: String
  },
  setup(props) {
    const podcastState = computed(() => ({
      collectionId: props.collectionId,
      collectionName: props.collectionName,
      artworkUrl: props.artworkUrl,
      artistName: props.artistName
    }))

    return {
      podcastState
    }
  }
}
</script>