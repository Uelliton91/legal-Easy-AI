'use client'

import { useState } from 'react'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Email para recuperação:', email)
    // Simular envio de email
    setIsSubmitted(true)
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
      maxWidth: '450px',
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
      padding: '40px 30px 30px 30px'
    },
    form: {
      width: '100%'
    },
    inputGroup: {
      marginBottom: '25px'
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
      marginBottom: '20px'
    },
    successMessage: {
      background: '#f0fff4',
      border: '1px solid #9ae6b4',
      borderRadius: '10px',
      padding: '20px',
      textAlign: 'center' as const,
      marginBottom: '20px'
    },
    successIcon: {
      fontSize: '48px',
      marginBottom: '15px'
    },
    successText: {
      color: '#2d3748',
      margin: '0 0 10px 0',
      fontSize: '16px'
    },
    footer: {
      textAlign: 'center' as const,
      marginTop: '20px'
    },
    footerText: {
      color: '#718096',
      margin: 0
    },
    link: {
      color: '#667eea',
      fontWeight: '600',
      textDecoration: 'none'
    },
    description: {
      color: '#718096',
      fontSize: '14px',
      textAlign: 'center' as const,
      marginBottom: '25px',
      lineHeight: '1.5'
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>
            <span>⚖️</span>
          </div>
          <h1 style={styles.title}>LegalEase AI</h1>
          <p style={styles.subtitle}>Recuperar Senha</p>
        </div>

        <div style={styles.formContainer}>
          {!isSubmitted ? (
            <>
              <p style={styles.description}>
                Digite seu email abaixo e enviaremos um link para redefinir sua senha.
              </p>
              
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
                  />
                </div>

                <button type="submit" style={styles.button}>
                  Enviar Link de Recuperação
                </button>
              </form>
            </>
          ) : (
            <div style={styles.successMessage}>
              <div style={styles.successIcon}>✅</div>
              <h3 style={{...styles.successText, fontWeight: 'bold', marginBottom: '15px'}}>
                Email Enviado!
              </h3>
              <p style={styles.successText}>
                Enviamos um link de recuperação para <strong>{email}</strong>
              </p>
              <p style={{...styles.successText, fontSize: '14px'}}>
                Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
              </p>
            </div>
          )}

          <div style={styles.footer}>
            <p style={styles.footerText}>
              Lembrou sua senha?{' '}
              <a href="/auth/signin" style={styles.link}>
                Faça login aqui
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}