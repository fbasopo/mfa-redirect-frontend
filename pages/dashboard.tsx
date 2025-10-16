import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function Dashboard() {
  const [user, setUser] = useState<{ name?: string; source?: string } | null>(null)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      const auth = localStorage.getItem('auth')
      if (!auth) {
        await router.replace('/mfa')
        return
      }
      const u = localStorage.getItem('user')
      setUser(u ? JSON.parse(u) : { name: 'Guest' })
    }
    checkAuth()
  }, [router])

  if (!user) return <div className="p-8">Loading...</div>

  return (
    <div className="p-8">
      <h1 className="text-2xl">Welcome back, {user.name}</h1>
      <p className="mt-2 text-sm text-slate-600">Came from: {user.source}</p>
      <p className="mt-4">This is a demo dashboard showing auto-login after MFA.</p>
    </div>
  )
}