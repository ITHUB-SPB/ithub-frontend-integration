import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useState } from 'react'
import apiClient from '#/api/client'
export const Route = createFileRoute('/login')({ beforeLoad: ({ context }) => { if (context.accessToken) throw redirect({ to: '/records' }) }, component: Login })
function Login() { const { setAccessToken } = Route.useRouteContext(); const navigate = Route.useNavigate(); const [error, setError] = useState(''); const [loading, setLoading] = useState(false)
  return <main className="container"><h1>Вход</h1><form onSubmit={async e => { e.preventDefault(); setLoading(true); setError(''); const data = new FormData(e.currentTarget); try { const result = await apiClient.auth.login({ username: String(data.get('username')), password: String(data.get('password')) }); setAccessToken(result.access_token); await navigate({ to: '/records' }) } catch (err) { setError((err as Error).message) } finally { setLoading(false) } }}><input name="username" placeholder="Логин" minLength={2} required /><input name="password" type="password" placeholder="Пароль" minLength={6} required /><button disabled={loading}>{loading ? 'Загрузка...' : 'Войти'}</button>{error && <p role="alert">{error}</p>}</form><Link to="/register">Регистрация</Link></main>
}
