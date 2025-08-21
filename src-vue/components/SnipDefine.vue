<template>
  <div class="snip-define-container">
    <div class="snip-define-nav">
      <router-link to="/" class="button fancy-button">
        ← Search Podcasts
      </router-link>
      <router-link to="/snips" class="button fancy-button">
        My Snips
      </router-link>
    </div>

    <div class="episode-header">
      <h2 class="episode-title">{{ trackName }}</h2>
      <p class="podcast-name">{{ collectionName }}</p>
    </div>

    <div class="audio-player-section">
      <audio ref="player" controls class="audio-player">
        <source :src="episodeUrl" type="audio/mpeg"/>
        Your browser does not support the audio element.
      </audio>
    </div>

    <div class="time-inputs-section">
      <h3>Define Snip Times</h3>
      
      <div class="time-input-group">
        <div class="time-input-field">
          <label for="start-time">Start Time</label>
          <input
            id="start-time"
            type="text"
            v-model="startTime"
            @input="handleStartTimeChange"
            placeholder="MM:SS or HH:MM:SS"
            class="time-input"
          />
        </div>

        <div class="time-input-field">
          <label for="end-time">End Time</label>
          <input
            id="end-time"
            type="text"
            v-model="endTime"
            @input="handleEndTimeChange"
            placeholder="MM:SS or HH:MM:SS"
            class="time-input"
          />
        </div>
      </div>

      <div class="save-button-container">
        <button 
          type="button" 
          :class="`button save-button ${isSaved ? 'saved' : ''}`"
          @click="handleSave"
          :disabled="!startTime && !endTime"
        >
          {{ isSaved ? 'Saved ✓' : 'Save Snip Times' }}
        </button>
      </div>

      <div v-if="startTime || endTime" class="snip-summary">
        <h4>Current Snip</h4>
        <p>
          <strong>Duration:</strong> {{ startTime }} - {{ endTime }}
          <span v-if="startTime && endTime" class="duration-calc">
            {{ ' (' + Math.max(0, timeToSeconds(endTime) - timeToSeconds(startTime)) + 's)' }}
          </span>
        </p>
      </div>
    </div>

    <div class="debug-section">
      <details>
        <summary>Debug Info</summary>
        <pre class="debug-data">{{ JSON.stringify(episodeData, null, 2) }}</pre>
      </details>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  name: 'SnipDefine',
  setup() {
    const route = useRoute()
    const player = ref(null)
    
    const startTime = ref('')
    const endTime = ref('')
    const isSaved = ref(false)
    
    // Get episode data from route state or history
    const episodeData = ref({})
    
    // In Vue Router 4, we need to handle state differently
    if (history.state) {
      // Get episode data directly from history.state (passed from Episode component)
      episodeData.value = {
        trackId: history.state.trackId,
        trackName: history.state.trackName,
        collectionName: history.state.collectionName,
        episodeUrl: history.state.episodeUrl,
        artworkUrl: history.state.artworkUrl,
        description: history.state.description,
        releaseDate: history.state.releaseDate
      }
    }
    
    const trackId = computed(() => route.params.trackId)
    const episodeUrl = computed(() => episodeData.value.episodeUrl || '')
    const trackName = computed(() => episodeData.value.trackName || '')
    const collectionName = computed(() => episodeData.value.collectionName || '')

    // Convert time string (MM:SS or HH:MM:SS) to seconds
    const timeToSeconds = (timeStr) => {
      if (!timeStr) return 0
      const parts = timeStr.split(':').map(num => parseInt(num, 10))
      if (parts.length === 2) {
        return parts[0] * 60 + parts[1] // MM:SS
      } else if (parts.length === 3) {
        return parts[0] * 3600 + parts[1] * 60 + parts[2] // HH:MM:SS
      }
      return 0
    }

    const handleStartTimeChange = () => {
      isSaved.value = false
    }

    const handleEndTimeChange = () => {
      isSaved.value = false
    }

    // Save times to localStorage
    const handleSave = () => {
      if (trackId.value && (startTime.value || endTime.value)) {
        const snipData = {
          startTime: startTime.value,
          endTime: endTime.value,
          episodeData: episodeData.value,
          lastModified: new Date().toISOString()
        }
        localStorage.setItem(`snip_${trackId.value}`, JSON.stringify(snipData))
        isSaved.value = true
      }
    }

    // Load saved times from localStorage on component mount
    onMounted(() => {
      if (trackId.value) {
        const savedData = localStorage.getItem(`snip_${trackId.value}`)
        if (savedData) {
          try {
            const { startTime: savedStart, endTime: savedEnd } = JSON.parse(savedData)
            startTime.value = savedStart || ''
            endTime.value = savedEnd || ''
            isSaved.value = !!(savedStart || savedEnd)
          } catch (error) {
            console.error('Error loading saved snip data:', error)
          }
        }
      }
    })

    console.log(JSON.stringify(episodeData.value))

    return {
      player,
      startTime,
      endTime,
      isSaved,
      episodeData,
      episodeUrl,
      trackName,
      collectionName,
      timeToSeconds,
      handleStartTimeChange,
      handleEndTimeChange,
      handleSave
    }
  }
}
</script>