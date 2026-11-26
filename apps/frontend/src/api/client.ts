import fetcher from './fetcher'
export type User = { username: string; role: 'user' | 'admin' }
export type Course = { id: string; title: string; records_count: number }
export type RecordItem = { id: number; course: Course; author: User; created_at: string }
type Auth = { accessToken: string | null }
const authHeaders = ({ accessToken }: Auth) => accessToken ? { Authorization: `Bearer ${accessToken}` } : {}

const allRecordsFn = ({ accessToken, authorId }: Auth & { authorId: string | null }) => fetcher<{ records: RecordItem[]; records_count: number }>({ path: '/records', headers: authHeaders({ accessToken }), searchParams: authorId ? { author: authorId } : {} })
const getRecord = ({ accessToken, id }: Auth & { id: number }) => fetcher<RecordItem>({ path: `/records/${id}`, headers: authHeaders({ accessToken }) })

const getMeFn = async ({
    accessToken,
}: Auth): Promise<User> => fetcher<User>({ path: '/auth/me', headers: authHeaders({ accessToken }) })

const loginFn = async ({
    username,
    password
}: { username: string, password: string }): Promise<{ access_token: string }> => {
    return fetcher<{ access_token: string }>({
        path: "/auth/login",
        method: "post",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            username,
            password
        })
    }).then(data => {
        if (!data.access_token) {
            throw new Error('No access token provided')
        }
        return data
    })
}

export default {
    records: {
        all: allRecordsFn, get: getRecord,
        create: ({ accessToken, course_id }: Auth & { course_id: string }) => fetcher<RecordItem>({ path: '/records', method: 'post', headers: { ...authHeaders({ accessToken }), 'Content-Type': 'application/json' }, body: JSON.stringify({ course_id }) }),
        delete: ({ accessToken, id }: Auth & { id: number }) => fetcher<void>({ path: `/records/${id}`, method: 'delete', headers: authHeaders({ accessToken }) }),
    },
    auth: {
        login: loginFn,
        register: ({ username, password }: { username: string; password: string }) => fetcher<void>({ path: '/auth', method: 'post', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) }),
        me: getMeFn
    },
    courses: () => fetcher<Course[]>({ path: '/courses' })
}
