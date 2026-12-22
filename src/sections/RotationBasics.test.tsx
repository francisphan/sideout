import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import RotationBasics from './RotationBasics'

describe.each(['perspective', 'top'] as const)('RotationBasics from the keyboard, %s view', (view) => {
  const reset = () => screen.getByRole('button', { name: 'Reset' })
  // In rotation 1 the setter is in zone 1, right back, behind OH1 in zone 2.
  const setter = () => screen.getByRole('button', { name: /^S, setter/ })

  it('moves the focused player with the arrow keys until a pair breaks the rule', async () => {
    const { container } = render(<RotationBasics view={view} />)
    expect(container.querySelector('.court-path-overlap-bad')).toBeNull()
    expect(screen.getByText(/use the arrow keys to move them/)).toBeInTheDocument()

    setter().focus()
    await userEvent.keyboard('{ArrowLeft}')
    expect(reset()).toBeEnabled()
    expect(screen.getByText('Legal. Every pair is in order.')).toBeInTheDocument()

    await userEvent.keyboard('{ArrowUp>20/}')
    expect(setter()).toHaveFocus()
    expect(container.querySelector('.court-path-overlap-bad')).not.toBeNull()

    // Moving back past the others reorders the perspective view; focus must survive it.
    await userEvent.keyboard('{ArrowDown>20/}')
    expect(setter()).toHaveFocus()
    expect(container.querySelector('.court-path-overlap-bad')).toBeNull()
  })

  it('keeps the player on the floor', async () => {
    render(<RotationBasics view={view} />)
    setter().focus()
    const start = setter().style.transform
    await userEvent.keyboard('{ArrowRight>40/}{ArrowDown>40/}')
    const corner = setter().style.transform
    expect(corner).not.toBe(start)
    await userEvent.keyboard('{ArrowRight}{ArrowDown}')
    expect(setter().style.transform).toBe(corner)
  })

  it('leaves browser shortcuts such as Alt+Left alone', () => {
    render(<RotationBasics view={view} />)
    expect(fireEvent.keyDown(setter(), { key: 'ArrowLeft', altKey: true })).toBe(true)
    expect(reset()).toBeDisabled()
    expect(fireEvent.keyDown(setter(), { key: 'ArrowLeft' })).toBe(false)
    expect(reset()).toBeEnabled()
  })
})
