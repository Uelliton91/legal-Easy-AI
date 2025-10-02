'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simular autenticação
    console.log('Email:', email, 'Senha:', password)
    
    // Simular delay de login
    setTimeout(() => {
      setIsLoading(false)
      // Redirecionar para o dashboard após login bem-sucedido
      router.push('/dashboard')
    }, 1500)
  }

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    },
    card: {
      maxWidth: '400px',
      width: '100%',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      overflow: 'hidden'
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      textAlign: 'center' as const
    },
    logo: {
      width: '60px',
      height: '60px',
      background: 'white',
      borderRadius: '15px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 15px',
      boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: 'white',
      margin: '0 0 5px 0'
    },
    subtitle: {
      color: '#e2e8ff',
      margin: 0,
      fontSize: '16px'
    },
    formContainer: {
      padding: '30px'
    },
    form: {
      width: '100%'
    },
    inputGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      color: '#4a5568',
      marginBottom: '8px'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #e2e8f0',
      borderRadius: '10px',
      fontSize: '16px',
      boxSizing: 'border-box' as const
    },
    button: {
      width: '100%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '14px',
      border: 'none',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      marginBottom: '15px',
      opacity: 1,
      transition: 'all 0.2s'
    },
    buttonDisabled: {
      opacity: 0.6,
      cursor: 'not-allowed'
    },
    footer: {
      textAlign: 'center' as const,
      marginTop: '20px'
    },
    footerText: {
      color: '#718096',
      margin: '8px 0'
    },
    link: {
      color: '#667eea',
      fontWeight: '600',
      textDecoration: 'none'
    },
    loadingSpinner: {
      display: 'inline-block',
      width: '20px',
      height: '20px',
      border: '3px solid rgba(255,255,255,0.3)',
      borderRadius: '50%',
      borderTopColor: 'white',
      animation: 'spin 1s ease-in-out infinite',
      marginRight: '8px'
    }
  }

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>
            <span>⚖️</span>
          </div>
          <h1 style={styles.title}>LegalEase AI</h1>
          <p style={styles.subtitle}>Entre na sua conta</p>
        </div>

        <div style={styles.formContainer}>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                placeholder="seu@email.com"
                required
                disabled={isLoading}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                placeholder="Sua senha"
                required
                disabled={isLoading}
              />
            </div>

            <button 
              type="submit" 
              style={{
                ...styles.button,
                ...(isLoading ? styles.buttonDisabled : {})
              }}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div style={styles.loadingSpinner}></div>
                  Entrando...
                </>
              ) : (
                'Entrar na Plataforma'
              )}
            </button>
          </form>

          <div style={styles.footer}>
            <p style={styles.footerText}>
              <a href="/auth/forgot-password" style={styles.link}>
                Esqueceu sua senha?
              </a>
            </p>
            <p style={styles.footerText}>
              Não tem conta?{' '}
              <a href="/auth/signup" style={styles.link}>
                Crie uma conta gratuita
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}