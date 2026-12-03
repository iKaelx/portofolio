import { useSyncExternalStore } from 'react'

type ToastState = { id: number; message: string } | null

let state: ToastState = null
let timer: number | undefined
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

export function showToast(message: string) {
  state = { id: Date.now(), message }
  emit()
  window.clearTimeout(timer)
  timer = window.setTimeout(() => { state = null; emit() }, 2400)
}

export function useToast() {
  return useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => { listeners.delete(listener) } },
    () => state,
    () => null,
  )
}
