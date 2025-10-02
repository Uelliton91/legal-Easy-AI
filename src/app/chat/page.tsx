'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Olá! Sou sua assistente jurídica especializada da LegalEase AI. Posso ajudar a esclarecer dúvidas sobre seu contrato analisado. Sobre qual aspecto gostaria de conversar?',
      role: 'assistant',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedContract, setSelectedContract] = useState('Contrato de Prestação de Serviços.pdf')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const contracts = [
    'Contrato de Prestação de Serviços.pdf',
    'Contrato de Locação.docx',
    'Contrato de Confidencialidade.pdf',
    'Termo de Aditamento.docx'
  ]

  const suggestedQuestions = [
    "Quais são os pontos mais críticos deste contrato?",
    "Explique a cláusula de confidencialidade",
    "Quais riscos devo me preocupar?",
    "Como posso negociar melhor este contrato?",
    "Quais são as obrigações das partes?"
  ]

  // Rolagem automática para a última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      role: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      // Fazer chamada para API do Gemini
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputMessage,
          contract: selectedContract
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erro na resposta da API')
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        role: 'assistant',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Erro:', error)
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sistema temporariamente indisponível. Por favor, tente novamente em alguns instantes.',
        role: 'assistant',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const styles = {
    container: {
      minHeight: '100vh',
      background: '#f8fafc',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      background: 'white',
      borderBottom: '1px solid #e2e8f0',
      padding: '16px 0',
      position: 'sticky' as const,
      top: 0,
      zIndex: 100
    },
    headerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      textDecoration: 'none',
      color: 'inherit'
    },
    logoIcon: {
      width: '32px',
      height: '32px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: 'bold'
    },
    logoText: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#2d3748'
    },
    userMenu: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    backButton: {
      background: 'none',
      border: '1px solid #e2e8f0',
      padding: '8px 16px',
      borderRadius: '6px',
      color: '#718096',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-block'
    },
    main: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '40px 20px',
      display: 'flex',
      gap: '30px',
      height: 'calc(100vh - 80px)'
    },
    sidebar: {
      width: '300px',
      background: 'white',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      padding: '25px',
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '20px'
    },
    sidebarTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#2d3748',
      marginBottom: '15px'
    },
    contractSelector: {
      padding: '12px 16px',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '14px',
      background: 'white',
      cursor: 'pointer'
    },
    suggestions: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '10px'
    },
    suggestionButton: {
      padding: '12px 16px',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      background: 'white',
      cursor: 'pointer',
      fontSize: '14px',
      textAlign: 'left' as const,
      color: '#4a5568',
      transition: 'all 0.2s'
    },
    chatContainer: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column' as const,
      background: 'white',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      overflow: 'hidden'
    },
    chatHeader: {
      padding: '25px',
      borderBottom: '1px solid #e2e8f0',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    },
    chatTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '4px'
    },
    chatSubtitle: {
      fontSize: '14px',
      opacity: 0.8
    },
    messagesContainer: {
      flex: 1,
      padding: '25px',
      overflowY: 'auto' as const,
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '20px'
    },
    message: {
      display: 'flex',
      gap: '12px',
      maxWidth: '80%'
    },
    messageUser: {
      alignSelf: 'flex-end',
      flexDirection: 'row-reverse' as const
    },
    messageAssistant: {
      alignSelf: 'flex-start'
    },
    avatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      fontSize: '14px',
      flexShrink: 0
    },
    avatarUser: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    },
    avatarAssistant: {
      background: '#e2e8f0',
      color: '#4a5568'
    },
    messageContent: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '4px'
    },
    messageBubble: {
      padding: '16px 20px',
      borderRadius: '20px',
      fontSize: '14px',
      lineHeight: '1.5'
    },
    bubbleUser: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderBottomRightRadius: '4px'
    },
    bubbleAssistant: {
      background: '#f7fafc',
      color: '#2d3748',
      border: '1px solid #e2e8f0',
      borderBottomLeftRadius: '4px'
    },
    messageTime: {
      fontSize: '12px',
      color: '#718096',
      padding: '0 8px'
    },
    timeUser: {
      textAlign: 'right' as const
    },
    timeAssistant: {
      textAlign: 'left' as const
    },
    inputContainer: {
      padding: '25px',
      borderTop: '1px solid #e2e8f0',
      background: 'white'
    },
    inputWrapper: {
      display: 'flex',
      gap: '12px',
      alignItems: 'flex-end'
    },
    textArea: {
      flex: 1,
      padding: '16px 20px',
      border: '1px solid #e2e8f0',
      borderRadius: '20px',
      fontSize: '14px',
      fontFamily: 'inherit',
      resize: 'none' as const,
      minHeight: '60px',
      maxHeight: '120px'
    },
    sendButton: {
      padding: '16px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '20px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'all 0.2s',
      opacity: 1
    },
    sendButtonDisabled: {
      opacity: 0.5,
      cursor: 'not-allowed'
    },
    loadingDots: {
      display: 'flex',
      gap: '4px',
      padding: '16px 20px',
      background: '#f7fafc',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      alignSelf: 'flex-start'
    },
    dot: {
      width: '8px',
      height: '8px',
      background: '#a0aec0',
      borderRadius: '50%',
      animation: 'bounce 1.4s infinite ease-in-out'
    },
    dot1: { animationDelay: '-0.32s' },
    dot2: { animationDelay: '-0.16s' }
  }

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes bounce {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1); }
          }
        `}
      </style>
      
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <a href="/dashboard" style={styles.logo}>
            <div style={styles.logoIcon}>⚖️</div>
            <div style={styles.logoText}>LegalEase AI</div>
          </a>
          <div style={styles.userMenu}>
            <a href="/dashboard" style={styles.backButton}>
              Voltar ao Dashboard
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <div>
            <h3 style={styles.sidebarTitle}>Contrato em Análise</h3>
            <select 
              value={selectedContract}
              onChange={(e) => setSelectedContract(e.target.value)}
              style={styles.contractSelector}
            >
              {contracts.map(contract => (
                <option key={contract} value={contract}>{contract}</option>
              ))}
            </select>
          </div>

          <div>
            <h3 style={styles.sidebarTitle}>Perguntas Sugeridas</h3>
            <div style={styles.suggestions}>
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  style={styles.suggestionButton}
                  onClick={() => handleSuggestedQuestion(question)}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = '#667eea'
                    e.currentTarget.style.background = '#f7fafc'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = '#e2e8f0'
                    e.currentTarget.style.background = 'white'
                  }}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 'auto', padding: '16px', background: '#f7fafc', borderRadius: '12px' }}>
            <p style={{ fontSize: '12px', color: '#718096', textAlign: 'center' }}>
              💡 <strong>Dica:</strong> A IA analisou seu contrato e pode esclarecer pontos específicos sobre cláusulas, riscos e recomendações.
            </p>
          </div>
        </div>

        {/* Chat Area */}
        <div style={styles.chatContainer}>
          {/* Chat Header */}
          <div style={styles.chatHeader}>
            <h2 style={styles.chatTitle}>Assistente Jurídica IA</h2>
            <p style={styles.chatSubtitle}>Analisando: {selectedContract}</p>
          </div>

          {/* Messages */}
          <div style={styles.messagesContainer}>
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  ...styles.message,
                  ...(message.role === 'user' ? styles.messageUser : styles.messageAssistant)
                }}
              >
                <div style={{
                  ...styles.avatar,
                  ...(message.role === 'user' ? styles.avatarUser : styles.avatarAssistant)
                }}>
                  {message.role === 'user' ? '👤' : '🤖'}
                </div>
                <div style={styles.messageContent}>
                  <div style={{
                    ...styles.messageBubble,
                    ...(message.role === 'user' ? styles.bubbleUser : styles.bubbleAssistant)
                  }}>
                    {message.content}
                  </div>
                  <div style={{
                    ...styles.messageTime,
                    ...(message.role === 'user' ? styles.timeUser : styles.timeAssistant)
                  }}>
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
              <div style={styles.message}>
                <div style={{...styles.avatar, ...styles.avatarAssistant}}>
                  🤖
                </div>
                <div style={styles.loadingDots}>
                  <div style={{...styles.dot, ...styles.dot1}}></div>
                  <div style={{...styles.dot, ...styles.dot2}}></div>
                  <div style={styles.dot}></div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={styles.inputContainer}>
            <div style={styles.inputWrapper}>
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua pergunta sobre o contrato..."
                style={styles.textArea}
                rows={1}
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                style={{
                  ...styles.sendButton,
                  ...((!inputMessage.trim() || isLoading) ? styles.sendButtonDisabled : {})
                }}
              >
                {isLoading ? '⏳' : '📤'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}