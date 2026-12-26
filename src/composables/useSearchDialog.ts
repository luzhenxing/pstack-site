import { ref } from 'vue'

const open = ref(false)

export function useSearchDialog() {
  function openSearch() {
    open.value = true
  }
  function closeSearch() {
    open.value = false
  }
  return { open, openSearch, closeSearch }
}
