import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Globe, Mail } from "lucide-react"

export interface User {
  id: number
  name: string
  username: string
  email: string
  address: { city: string }
  phone: string
  website: string
  company: { name: string }
}

export default function UserCard({ user }: { user: User }) {
  const { name, email, address, phone, website, company } = user
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-2">
          <span className="line-clamp-1">{name}</span>
          <Badge variant="secondary">{address?.city || "Unknown City"}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 opacity-70" />
          <a className="underline decoration-dotted" href={"mailto:" + email}>{email}</a>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 opacity-70" />
          <a className="underline decoration-dotted" href={"tel:" + phone}>{phone}</a>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 opacity-70" />
          <a className="underline decoration-dotted" href={"https://" + website} target="_blank" rel="noreferrer">{website}</a>
        </div>
        <div className="pt-2 text-muted-foreground">
          Company: <span className="font-medium text-foreground">{company?.name || "—"}</span>
        </div>
      </CardContent>
    </Card>
  )
}
