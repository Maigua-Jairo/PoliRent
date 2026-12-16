import { describe, expect, test } from 'vitest'
import {
  validarDescripcionRecurso,
  validarEtiquetasRecurso,
  validarNombreRecurso,
  validarPrecioRecurso,
} from './recursos.jsx'

describe('validaciones de recursos', () => {
  test('valida el nombre entre 3 y 30 caracteres luego de normalizar espacios', () => {
    expect(validarNombreRecurso('  A   B  ')).toBe('')
    expect(validarNombreRecurso('AB')).toMatch(/entre 3 y 30/)
    expect(validarNombreRecurso('a'.repeat(30))).toBe('')
    expect(validarNombreRecurso('a'.repeat(31))).toMatch(/entre 3 y 30/)
  })

  test('acepta la descripción vacía o de 10 a 500 caracteres', () => {
    expect(validarDescripcionRecurso('   ')).toBe('')
    expect(validarDescripcionRecurso('corta')).toMatch(/entre 10 y 500/)
    expect(validarDescripcionRecurso('a'.repeat(10))).toBe('')
    expect(validarDescripcionRecurso('a'.repeat(500))).toBe('')
    expect(validarDescripcionRecurso('a'.repeat(501))).toMatch(/entre 10 y 500/)
  })

  test('el precio es opcional, positivo, hasta 100000 y con máximo 2 decimales', () => {
    expect(validarPrecioRecurso('')).toBe('')
    expect(validarPrecioRecurso('0')).toMatch(/mayor que 0/)
    expect(validarPrecioRecurso('1.25')).toBe('')
    expect(validarPrecioRecurso('100000.00')).toBe('')
    expect(validarPrecioRecurso('100000.01')).toMatch(/no superar 100000/)
    expect(validarPrecioRecurso('1.001')).toMatch(/máximo 2 decimales/)
  })

  test('limita etiquetas a 15, valida longitud y evita repetidos sin distinguir tildes', () => {
    const quinceEtiquetas = Array.from({ length: 15 }, (_, indice) => `tag${indice}`)
    expect(validarEtiquetasRecurso(quinceEtiquetas.join(', '))).toBe('')
    expect(validarEtiquetasRecurso([...quinceEtiquetas, 'extra'].join(', '))).toMatch(/máximo 15/)
    expect(validarEtiquetasRecurso('a, laboratorio')).toMatch(/entre 2 y 30/)
    expect(validarEtiquetasRecurso(`${'a'.repeat(31)}, laboratorio`)).toMatch(/entre 2 y 30/)
    expect(validarEtiquetasRecurso('cámara, CAMARA')).toMatch(/no pueden repetirse/)
  })
})
