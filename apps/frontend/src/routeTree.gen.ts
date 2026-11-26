import { Route as rootRouteImport } from './routes/__root'
import { Route as IndexRouteImport } from './routes/index'
import { Route as LoginRouteImport } from './routes/login'
import { Route as RegisterRouteImport } from './routes/register'
import { Route as RecordsRouteImport } from './routes/records'
import { Route as RecordsCreateRouteImport } from './routes/records.create'
import { Route as RecordsIdRouteImport } from './routes/records.$id'
const IndexRoute = IndexRouteImport.update({ id: '/', path: '/', getParentRoute: () => rootRouteImport } as any)
const LoginRoute = LoginRouteImport.update({ id: '/login', path: '/login', getParentRoute: () => rootRouteImport } as any)
const RegisterRoute = RegisterRouteImport.update({ id: '/register', path: '/register', getParentRoute: () => rootRouteImport } as any)
const RecordsRoute = RecordsRouteImport.update({ id: '/records', path: '/records', getParentRoute: () => rootRouteImport } as any)
const RecordsCreateRoute = RecordsCreateRouteImport.update({ id: '/records/create', path: '/records/create', getParentRoute: () => rootRouteImport } as any)
const RecordsIdRoute = RecordsIdRouteImport.update({ id: '/records/$id', path: '/records/$id', getParentRoute: () => rootRouteImport } as any)
const rootRouteChildren = { IndexRoute, LoginRoute, RegisterRoute, RecordsRoute, RecordsCreateRoute, RecordsIdRoute }
export const routeTree = rootRouteImport._addFileChildren(rootRouteChildren as any)
