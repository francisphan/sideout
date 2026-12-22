import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Pos } from '../data/court'

interface Options {
  draggable: boolean
  onDrag?: (id: string, pos: Pos) => void
  onSelect?: (id: string | null) => void
  selectedId?: string | null
  /** Converts a pointer event to court coordinates, or null if off the floor. */
  toCourt: (e: PointerEvent<SVGGElement>) => Pos | null
  /** Keeps a dragged player on the visible floor. */
  clampPos: (pos: Pos) => Pos
}

/** How far one arrow key press moves a player (m). */
const KEY_STEP = 0.3

const ARROWS: Record<string, Pos> = {
  ArrowLeft: { x: -KEY_STEP, y: 0 },
  ArrowRight: { x: KEY_STEP, y: 0 },
  ArrowUp: { x: 0, y: -KEY_STEP },
  ArrowDown: { x: 0, y: KEY_STEP },
}

/** Hover, focus, tap-to-pin, drag and arrow-key handling shared by both court views. */
export function usePlayerInteraction({
  draggable,
  onDrag,
  onSelect,
  selectedId,
  toCourt,
  clampPos,
}: Options) {
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [dragId, setDragId] = useState<string | null>(null)
  const movedRef = useRef(false)

  function handlersFor(id: string, at: Pos) {
    const endDrag = (e: PointerEvent<SVGGElement>) => {
      if (dragId === null) return
      e.currentTarget.releasePointerCapture(e.pointerId)
      setDragId(null)
    }
    return {
      onPointerEnter: () => setHoverId(id),
      onPointerLeave: () => setHoverId((h) => (h === id ? null : h)),
      onPointerDown: (e: PointerEvent<SVGGElement>) => {
        if (!draggable) return
        e.currentTarget.setPointerCapture(e.pointerId)
        movedRef.current = false
        setDragId(id)
      },
      onPointerMove: (e: PointerEvent<SVGGElement>) => {
        if (dragId !== id) return
        const pos = toCourt(e)
        if (pos) {
          movedRef.current = true
          onDrag?.(id, clampPos(pos))
        }
      },
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClick: () => {
        if (movedRef.current) {
          movedRef.current = false
          return
        }
        onSelect?.(selectedId === id ? null : id)
      },
      onFocus: () => setHoverId(id),
      onBlur: () => setHoverId((h) => (h === id ? null : h)),
      onKeyDown: (e: KeyboardEvent<SVGGElement>) => {
        if (e.key === 'Escape') onSelect?.(null)
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect?.(selectedId === id ? null : id)
        }
        const step = ARROWS[e.key]
        if (draggable && step && !e.altKey && !e.ctrlKey && !e.metaKey) {
          e.preventDefault()
          onDrag?.(id, clampPos({ x: at.x + step.x, y: at.y + step.y }))
        }
      },
    }
  }

  return { hoverId, dragId, handlersFor }
}
