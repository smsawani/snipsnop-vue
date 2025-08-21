<template>
  <div class="snip-list-container">
    <audio ref="audioRef" style="display: none" />
    
    <div class="snip-list-header">
      <h1>My Snips</h1>
      <p class="snip-count">{{ snips.length }} saved snip{{ snips.length !== 1 ? 's' : '' }}</p>
    </div>

    <div v-if="snips.length === 0" class="empty-state">
      <h3>No snips saved yet</h3>
      <p>Start by searching for podcasts and defining your first snip!</p>
      <router-link to="/" class="button">
        Search Podcasts
      </router-link>
    </div>
    
    <div v-else class="snips-grid">
      <div v-for="snip in snips" :key="snip.storageKey" class="snip-card">
        <div class="snip-card-header">
          <div class="snip-episode-info">
            <img 
              v-if="snip.episodeData?.artworkUrl"
              :src="snip.episodeData.artworkUrl" 
              :alt="snip.episodeData.trackName" 
              class="snip-artwork"
            />
            <div class="snip-text-info">
              <h3 class="snip-episode-title">
                {{ snip.episodeData?.trackName || 'Unknown Episode' }}
              </h3>
              <p class="snip-podcast-name">
                {{ snip.episodeData?.collectionName || 'Unknown Podcast' }}
              </p>
            </div>
          </div>
        </div>

        <div class="snip-times">
          <div class="snip-time-range">
            <strong>Snip:</strong> {{ snip.startTime || '--:--' }} - {{ snip.endTime || '--:--' }}
            <span v-if="snip.startTime && snip.endTime" class="snip-duration">
              {{ ' (' + calculateDuration(snip.startTime, snip.endTime) + 's)' }}
            </span>
          </div>
          <div class="snip-saved-date">
            Saved: {{ formatDate(snip.lastModified) }}
          </div>
        </div>

        <div 
          v-if="snip.episodeData?.episodeUrl && snip.startTime && snip.endTime" 
          class="snip-playback"
        >
          <div class="snip-controls">
            <button 
              :class="`snip-play-button ${isPlaying(snip) ? 'playing' : ''}`"
              @click="playSnip(snip)"
              :title="isPlaying(snip) ? 'Pause' : 'Play snip'"
            >
              {{ isPlaying(snip) ? '⏸️' : '▶️' }}
            </button>
            
            <button 
              v-if="playingSnip?.trackId === snip.trackId"
              class="snip-stop-button"
              @click="stopSnip"
              title="Stop"
            >
              ⏹️
            </button>
            
            <span class="snip-controls-label">
              {{ isPlaying(snip) ? 'Playing snip...' : 'Play snip' }}
            </span>
          </div>
          
          <div v-if="playingSnip?.trackId === snip.trackId" class="snip-progress">
            <div class="snip-progress-bar">
              <div 
                class="snip-progress-fill"
                :style="{ width: getPlaybackProgress(snip) * 100 + '%' }"
              />
            </div>
          </div>
        </div>

        <div class="snip-actions">
          <router-link 
            :to="{ 
              path: `/snipdefine/${snip.trackId}`, 
              state: snip.episodeData 
            }"
            class="button snip-edit-button"
          >
            Edit Snip
          </router-link>
          <button 
            class="button snip-delete-button"
            @click="deleteSnip(snip.storageKey)"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'

export default {
  name: 'SnipList',
  setup() {
    const snips = ref([])
    const playingSnip = ref(null)
    const currentTime = ref(0)
    const audioRef = ref(null)
    const timeUpdateInterval = ref(null)

    const loadSnips = () => {
      const snipItems = []
      
      // Iterate through all localStorage items
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        
        // Only process keys that start with 'snip_'
        if (key && key.startsWith('snip_')) {
          try {
            const data = JSON.parse(localStorage.getItem(key))
            const trackId = key.replace('snip_', '')
            
            snipItems.push({
              trackId,
              ...data,
              storageKey: key
            })
          } catch (error) {
            console.error(`Error parsing snip data for ${key}:`, error)
          }
        }
      }
      
      // Sort by lastModified date (most recent first)
      snipItems.sort((a, b) => new Date(b.lastModified) - new Date(a.lastModified))
      snips.value = snipItems
    }

    const deleteSnip = (storageKey) => {
      if (window.confirm('Are you sure you want to delete this snip?')) {
        localStorage.removeItem(storageKey)
        loadSnips() // Reload the list
      }
    }

    const formatDate = (dateString) => {
      if (!dateString) return 'Unknown'
      try {
        return new Date(dateString).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      } catch (error) {
        return 'Invalid date'
      }
    }

    // Convert time string to seconds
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

    const calculateDuration = (startTime, endTime) => {
      if (!startTime || !endTime) return null
      const duration = Math.max(0, timeToSeconds(endTime) - timeToSeconds(startTime))
      return duration
    }

    // Audio playback controls
    const playSnip = (snip) => {
      if (!snip.episodeData?.episodeUrl) return

      const audio = audioRef.value
      if (!audio) return

      const startSeconds = timeToSeconds(snip.startTime)
      const endSeconds = timeToSeconds(snip.endTime)

      if (playingSnip.value?.trackId === snip.trackId) {
        // Already playing this snip, just toggle play/pause
        if (audio.paused) {
          audio.play()
        } else {
          audio.pause()
        }
        return
      }

      // Stop any currently playing audio
      audio.pause()
      
      // Set new audio source and play
      audio.src = snip.episodeData.episodeUrl
      audio.currentTime = startSeconds
      playingSnip.value = snip
      currentTime.value = startSeconds

      // Start playing
      audio.play().then(() => {
        // Set up interval to check playback progress
        if (timeUpdateInterval.value) {
          clearInterval(timeUpdateInterval.value)
        }
        
        timeUpdateInterval.value = setInterval(() => {
          const current = audio.currentTime
          currentTime.value = current
          
          // Stop at end time if specified
          if (endSeconds > startSeconds && current >= endSeconds) {
            audio.pause()
            playingSnip.value = null
            clearInterval(timeUpdateInterval.value)
          }
        }, 100)
      }).catch(error => {
        console.error('Error playing audio:', error)
        playingSnip.value = null
      })
    }

    const stopSnip = () => {
      const audio = audioRef.value
      if (audio) {
        audio.pause()
      }
      playingSnip.value = null
      if (timeUpdateInterval.value) {
        clearInterval(timeUpdateInterval.value)
      }
    }

    const getPlaybackProgress = (snip) => {
      if (playingSnip.value?.trackId !== snip.trackId) return 0
      
      const startSeconds = timeToSeconds(snip.startTime)
      const endSeconds = timeToSeconds(snip.endTime)
      const duration = endSeconds - startSeconds
      
      if (duration <= 0) return 0
      
      const progress = (currentTime.value - startSeconds) / duration
      return Math.max(0, Math.min(1, progress))
    }

    const isPlaying = (snip) => {
      return playingSnip.value?.trackId === snip.trackId && audioRef.value && !audioRef.value.paused
    }

    onMounted(() => {
      loadSnips()
    })

    // Clean up interval on unmount
    onUnmounted(() => {
      if (timeUpdateInterval.value) {
        clearInterval(timeUpdateInterval.value)
      }
    })

    return {
      snips,
      playingSnip,
      currentTime,
      audioRef,
      deleteSnip,
      formatDate,
      calculateDuration,
      playSnip,
      stopSnip,
      getPlaybackProgress,
      isPlaying
    }
  }
}
</script>