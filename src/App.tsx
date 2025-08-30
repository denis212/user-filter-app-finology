import { Routes, Route, NavLink } from 'react-router-dom'
import UsersPage from './pages/Users'
import { Users } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 font-semibold">
            <Users className="h-5 w-5" />
            <span>Users Directory</span>
          </NavLink>
          <a
            href="https://jsonplaceholder.typicode.com/users"
            target="_blank"
            className="text-sm underline decoration-dotted"
            rel="noreferrer"
          >
            API
          </a>
        </div>
      </header>

      <main className="container py-6">
        <Routes>
          <Route path="/" element={<UsersPage />} />
          <Route path="*" element={<div className="py-20 text-center text-muted-foreground">Not found</div>} />
        </Routes>
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Built with React, Vite, TypeScript, Tailwind, and shadcn/ui.
      </footer>
    </div>
  )
}
