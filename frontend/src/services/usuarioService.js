import axiosClient from '../api/axiosCliente.js'

export const listarUsuarios = async (filtros = {}, { signal } = {}) => {
  const params = Object.fromEntries(Object.entries(filtros).filter(([, valor]) => valor))
  const { data } = await axiosClient.get('/api/usuarios', { params, signal })
  return data
}

export const eliminarUsuario = async (id) => {
  const { data } = await axiosClient.delete(`/api/usuarios/${id}`)
  return data
}
