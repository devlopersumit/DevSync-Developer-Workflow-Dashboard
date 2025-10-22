// Auth utility functions
export const getStoredToken = () => {
  return localStorage.getItem('token')
}

export const setStoredToken = (token) => {
  localStorage.setItem('token', token)
}

export const removeStoredToken = () => {
  localStorage.removeItem('token')
}

export const isTokenExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.exp * 1000 < Date.now()
  } catch {
    return true
  }
}

export const getTokenPayload = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1]))
  } catch {
    return null
  }
}
