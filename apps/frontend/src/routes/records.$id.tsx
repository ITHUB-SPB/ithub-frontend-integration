import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import apiClient, { RecordItem } from '#/api/client'
export const Route = createFileRoute('/records/$id')({ beforeLoad: ({ context }) => { if (!context.accessToken) throw redirect({ to: '/login' }) }, component: RecordDetails })
function RecordDetails() { const { id } = Route.useParams(); const { accessToken } = Route.useRouteContext(); const [record, setRecord] = useState<RecordItem | null>(null); const [error, setError] = useState('');
  useEffect(() => { apiClient.records.get({ accessToken, id: Number(id) }).then(setRecord).catch(e => setError(e.message)) }, [accessToken, id])
  return <main className="container"><Link to="/records">Все заявки</Link><h1>Заявка</h1>{error ? <p role="alert">{error}</p> : !record ? <p>Загрузка...</p> : <article><p>Курс: {record.course.title}</p><p>Создана: {record.created_at}</p><p>Пользователь: {record.author.username}</p></article>}</main>
}
