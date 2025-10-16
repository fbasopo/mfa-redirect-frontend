import { useState } from 'react'
import { useRouter } from 'next/router'

export default function MFA() {
  const [otp, setOtp] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // in this demo accept 123456
    if (otp.trim() === '123456') {
      localStorage.setItem('auth', 'true')
      // optionally read login source
      const source = localStorage.getItem('loginSource') ?? 'direct'
      localStorage.setItem('user', JSON.stringify({ name: 'Francesca', source }))
      router.replace('/dashboard')
    } else {
      alert('Invalid OTP. Hint: use 123456')
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl mb-4">Multi-factor Authentication</h2>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input className="border p-2 rounded" value={otp} onChange={e => setOtp(e.target.value)} placeholder="Enter code" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Verify</button>
      </form>
    </div>
  )
}