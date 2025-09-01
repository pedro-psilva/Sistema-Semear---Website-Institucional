import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    alert('Login de demonstração')
  }

  return (
    <main className="min-h-[calc(100vh-4rem-64px)] bg-surface flex items-center">
      <div className="mx-auto max-w-md w-full px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
          <h1 className="text-xl font-semibold text-ink">Acessar</h1>
          <p className="mt-1 text-ink/70 text-sm">Entre com suas credenciais</p>
          <form onSubmit={submit} className="mt-6 grid gap-4">
            <label className="grid gap-1">
              <span className="text-sm text-ink/80">E-mail</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-md border border-black/10 px-3 outline-none focus:ring-2 focus:ring-primary"
                placeholder="seu@email.com"
              />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-ink/80">Senha</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-md border border-black/10 px-3 outline-none focus:ring-2 focus:ring-primary"
                placeholder="••••••••"
              />
            </label>
            <button type="submit" className="h-11 rounded-md bg-primary text-ink font-semibold">Entrar</button>
            <button type="button" className="text-sm text-ink/70 hover:text-ink text-left">Esqueci minha senha</button>
          </form>
        </div>
      </div>
    </main>
  )
}

