import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import apiClient, { RecordItem } from '#/api/client'
export const Route = createFileRoute('/records')({ beforeLoad: ({ context }) => { if (!context.accessToken) throw redirect({ to: '/login' }) }, component: Records })
function Records() { const { accessToken, username, setAccessToken } = Route.useRouteContext(); const navigate = Route.useNavigate(); const [records, setRecords] = useState<RecordItem[]>([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(true)
  const load = () => { setLoading(true); apiClient.records.all({ accessToken, authorId: username }).then(result => setRecords(result.records)).catch(e => setError(e.message)).finally(() => setLoading(false)) }; useEffect(load, [])
  const remove = async (id: number) => { if (!confirm('Удалить заявку?')) return; try { await apiClient.records.delete({ accessToken, id }); setRecords(items => items.filter(item => item.id !== id)) } catch (e) { setError((e as Error).message) } }
  return <main className="container"><nav><span>{username}</span><button onClick={() => { setAccessToken(null); navigate({ to: '/' }) }}>Выйти</button></nav><h1>Мои заявки</h1><Link to="/records/create">Создать заявку</Link>{loading ? <p>Загрузка...</p> : <ul>{records.map(record => <li key={record.id}><Link to="/records/$id" params={{ id: String(record.id) }}>{record.course.title}</Link> <button onClick={() => remove(record.id)}>Удалить</button></li>)}</ul>}{!loading && !records.length && <p>Заявок пока нет</p>}{error && <p role="alert">{error}</p>}</main>
}
