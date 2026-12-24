import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import apiClient from "#/api/client";
import type { RecordItem } from "#/types";

export const Route = createFileRoute("/records/$id")({
  component: RecordDetails,
});

function RecordDetails() {
  const { id } = Route.useParams();

  const [record, setRecord] = useState<RecordItem | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadRecord = async () => {
      try {
        setLoading(true);
        setError(null);

        const result = await apiClient.records.get({
          id: Number(id),
        });

        if (!cancelled) {
          setRecord(result);
        }
      } catch (error) {
        if (!cancelled) {
          setError(
            error instanceof Error
              ? error.message
              : "Не удалось загрузить запись",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadRecord();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold">FastAPI Integration</h1>

      <Link to="/records">Все записи</Link>

      {isLoading ? (
        <p aria-busy="true">Загрузка...</p>
      ) : error ? (
        <p role="alert">Ошибка: {error}</p>
      ) : record ? (
        <article>
          <h2>Запись №{record.id}</h2>
          <p>Курс: {record.course.title}</p>
          <p>Пользователь: {record.author.username}</p>
          <p>Дата создания: {new Date(record.created_at).toLocaleString()}</p>
        </article>
      ) : null}
    </main>
  );
}
