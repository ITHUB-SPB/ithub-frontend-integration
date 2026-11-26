import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useState } from 'react'
import apiClient from '#/api/client'
export const Route = createFileRoute('/register')({ beforeLoad: ({ context }) => { if (context.accessToken) throw redirect({ to: '/records' }) }, component: Register })
function Register() { const navigate = Route.useNavigate(); const [error, setError] = useState(''); const [loading, setLoading] = useState(false)
  return <main className="container"><h1>Регистрация</h1><form onSubmit={async e => { e.preventDefault(); setLoading(true); setError(''); const data = new FormData(e.currentTarget); try { await apiClient.auth.register({ username: String(data.get('username')), password: String(data.get('password')) }); await navigate({ to: '/login' }) } catch (err) { setError((err as Error).message) } finally { setLoading(false) } }}><input name="username" placeholder="Логин" minLength={2} required /><input name="password" type="password" placeholder="Пароль" minLength={6} required /><button disabled={loading}>{loading ? 'Загрузка...' : 'Зарегистрироваться'}</button>{error && <p role="alert">{error}</p>}</form><Link to="/login">Войти</Link></main>
}
