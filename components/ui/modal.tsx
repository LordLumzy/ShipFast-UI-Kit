import * as React from "react"
const Modal = ({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: React.ReactNode; title?: string }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 bg-background rounded-lg shadow-lg w-full max-w-md p-6">
        {title && <h2 className="text-xl font-semibold mb-4">{title}</h2>}
        {children}
        <button onClick={onClose} className="mt-4 w-full bg-primary text-primary-foreground py-2 rounded-md hover:bg-primary/90">Close</button>
      </div>
    </div>
  )
}
export { Modal }
