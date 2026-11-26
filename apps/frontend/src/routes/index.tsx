import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import apiClient, { Course } from '#/api/client'
export const Route = createFileRoute('/')({ beforeLoad: ({ context }) => { if (context.accessToken) throw redirect({ to: '/records' }) }, component: Landing })
function Landing() {
  const [courses, setCourses] = useState<Course[]>([]); const [error, setError] = useState<string | null>(null)
  useEffect(() => { apiClient.courses().then(setCourses).catch(e => setError(e.message)) }, [])
  return <main className="container"><h1>Курсы</h1>{error && <p role="alert">{error}</p>}<ul>{courses.map(course => <li key={course.id}>{course.title}: {course.records_count} заявок</li>)}</ul><p><Link to="/login">Войти</Link> или <Link to="/register">зарегистрироваться</Link></p></main>
}
