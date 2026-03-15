import type { Member } from '~/types/channel'

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
  displayName: string
  codeInscription: string
}

export interface AuthResponse {
  token: string
  user?: Member
}

export const AuthService = {
  login: (api: any, payload: LoginPayload): Promise<AuthResponse> =>
    api.post('/api/login', payload, { headers: { 'Content-Type': 'application/json' } }),

  register: (api: any, payload: RegisterPayload): Promise<AuthResponse> =>
    api.post('/api/register', payload, { headers: { 'Content-Type': 'application/json' } }),

  me: (api: any): Promise<Member> =>
    api.get('/api/ws-b/users/me'),
}
