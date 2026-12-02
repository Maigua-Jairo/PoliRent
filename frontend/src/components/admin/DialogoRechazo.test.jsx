import { beforeEach, describe, expect, test, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DialogoRechazo from './DialogoRechazo.jsx'
import { rechazarPrestamo } from '../../services/prestamoService.js'

vi.mock('../../services/prestamoService.js', () => ({ rechazarPrestamo: vi.fn() }))

const prestamo = { _id: 'p1', recurso: { nombre: 'Microscopio' } }
const renderDialogo = () =>
  render(<DialogoRechazo prestamo={prestamo} onCerrar={vi.fn()} onResultado={vi.fn()} />)

beforeEach(() => {
  vi.clearAllMocks()
  rechazarPrestamo.mockResolvedValue({ msg: 'Solicitud rechazada correctamente' })
})

describe('DialogoRechazo', () => {
  test('exige un motivo y muestra el mensaje de campo obligatorio', async () => {
    renderDialogo()
    const dialogo = within(screen.getByRole('alertdialog'))

    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, rechazar' }))

    expect(await dialogo.findByRole('alert')).toHaveTextContent('El motivo de rechazo es obligatorio')
    expect(rechazarPrestamo).not.toHaveBeenCalled()
    expect(screen.getByRole('alertdialog')).toBeInTheDocument()
  })

  test.each([
    ['menos de 30 caracteres', 'x'.repeat(29)],
    ['más de 200 caracteres', 'x'.repeat(201)],
  ])('rechaza motivos con %s', async (_caso, motivo) => {
    renderDialogo()
    const dialogo = within(screen.getByRole('alertdialog'))
    fireEvent.change(dialogo.getByLabelText(/Motivo de rechazo/), { target: { value: motivo } })

    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, rechazar' }))

    expect(await dialogo.findByRole('alert')).toHaveTextContent('El motivo de rechazo debe tener entre 30 y 200 caracteres')
    expect(rechazarPrestamo).not.toHaveBeenCalled()
  })

  test.each([
    ['límite mínimo', 'x'.repeat(30)],
    ['límite máximo', 'x'.repeat(200)],
  ])('acepta el %s', async (_caso, motivo) => {
    renderDialogo()
    const dialogo = within(screen.getByRole('alertdialog'))
    fireEvent.change(dialogo.getByLabelText(/Motivo de rechazo/), { target: { value: motivo } })

    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, rechazar' }))

    expect(rechazarPrestamo).toHaveBeenCalledWith(prestamo._id, motivo)
  })

  test('normaliza espacios antes de enviar el motivo', async () => {
    renderDialogo()
    const dialogo = within(screen.getByRole('alertdialog'))
    fireEvent.change(dialogo.getByLabelText(/Motivo de rechazo/), {
      target: { value: '  Recurso   requerido para una actividad académica  ' },
    })

    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, rechazar' }))

    expect(rechazarPrestamo).toHaveBeenCalledWith(prestamo._id, 'Recurso requerido para una actividad académica')
  })
})
