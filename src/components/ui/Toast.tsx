import { useToast } from '@/lib/toast'

/** Mount once. Trigger with showToast() from anywhere. */
export function Toast() {
  const toast = useToast()
  return (
    <div aria-live="polite" role="status">
      {toast && <div className="toast" key={toast.id}>{toast.message}</div>}
    </div>
  )
}
