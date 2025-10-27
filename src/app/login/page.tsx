// src/app/login/page.tsx
import AuthButtons from '@/components/AuthButtons'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-6 bg-white shadow-md rounded">
        <h1 className="text-2xl font-semibold mb-4">Sign in to Fastbreak</h1>
        <AuthButtons />
      </div>
    </div>
  )
}
