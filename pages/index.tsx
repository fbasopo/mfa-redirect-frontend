import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('auth')
    if (auth) {
      router.replace('/dashboard')
      return
    }
    
    const { source } = router.query as { source?: string }
    if (source) {
      localStorage.setItem('loginSource', source)
    }
    // Always redirect to MFA if not authenticated
    router.replace('/mfa')
  }, [router.query])

  return (
    <main className="h-screen flex items-center justify-center">
      <h1 className="text-xl">Redirecting to MFA...</h1>
    </main>
  )
}
