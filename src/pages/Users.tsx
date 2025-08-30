import { useCallback, useEffect, useMemo, useState } from "react"
import UserCard, { type User } from "@/components/UserCard"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Filter, RefreshCcw } from "lucide-react"

function useUsers() {
  const [data, setData] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users")
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = (await res.json()) as User[]
      setData(json)
    } catch (e: any) {
      setError(e?.message ?? "Failed to load users")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchUsers() }, [fetchUsers])

  return { data, loading, error, refetch: fetchUsers }
}

function useDebounced<T>(value: T, delay = 200) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

export default function UsersPage() {
  const { data: users, loading, error, refetch } = useUsers()

  // Filters
  const [search, setSearch] = useState("")
  const debouncedSearch = useDebounced(search, 250)
  const [city, setCity] = useState<string>("all")
  const [company, setCompany] = useState<string>("all")

  const cities = useMemo(
    () => Array.from(new Set(users.map(u => u.address?.city).filter(Boolean))).sort(),
    [users]
  )
  const companies = useMemo(
    () => Array.from(new Set(users.map(u => u.company?.name).filter(Boolean))).sort(),
    [users]
  )

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    return users.filter(u => {
      const byName = q ? u.name.toLowerCase().includes(q) : true
      const byCity = city === "all" ? true : (u.address?.city ?? "") === city
      const byCompany = company === "all" ? true : (u.company?.name ?? "") === company
      return byName && byCity && byCompany
    })
  }, [users, debouncedSearch, city, company])

  const clearAll = () => {
    setSearch("")
    setCity("all")
    setCompany("all")
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border bg-card p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="flex-1">
            <label className="mb-1 block text-sm font-medium">Search by name</label>
            <Input
              placeholder="Type a name…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="min-w-[220px]">
            <label className="mb-1 block text-sm font-medium">City</label>
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger><SelectValue placeholder="All cities" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                {cities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="min-w-[240px]">
            <label className="mb-1 block text-sm font-medium">Company</label>
            <Select value={company} onValueChange={setCompany}>
              <SelectTrigger><SelectValue placeholder="All companies" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                {companies.map(co => <SelectItem key={co} value={co}>{co}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            <Button variant="secondary" onClick={clearAll} title="Clear all filters">
              <Filter className="mr-2 h-4 w-4" /> Clear
            </Button>
            <Button variant="outline" onClick={refetch} title="Refetch data">
              <RefreshCcw className="mr-2 h-4 w-4" /> Refresh
            </Button>
          </div>
        </div>
      </section>

      {loading && (
        <section>
          <div className="mb-3 text-sm text-muted-foreground">Loading users…</div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl border p-4">
                <Skeleton className="mb-3 h-6 w-2/3" />
                <Skeleton className="mb-2 h-4 w-1/2" />
                <Skeleton className="mb-2 h-4 w-5/6" />
                <Skeleton className="h-4 w-3/5" />
              </div>
            ))}
          </div>
        </section>
      )}

      {error && !loading && (
        <section className="rounded-xl border p-6 text-center">
          <p className="mb-4 text-sm text-red-600">Error: {error}</p>
          <Button onClick={refetch}>Try again</Button>
        </section>
      )}

      {!loading && !error && (
        <section className="space-y-3">
          <div className="text-sm text-muted-foreground">{filtered.length} of {users.length} users</div>
          {filtered.length === 0 ? (
            <div className="rounded-xl border p-10 text-center text-sm text-muted-foreground">
              No users match your filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map(user => <UserCard key={user.id} user={user} />)}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
