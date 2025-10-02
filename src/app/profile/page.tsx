'use client'

import { useState } from 'react'

export default function Profile() {
  const [activeTab, setActiveTab] = useState('dados')
  const [isEditing, setIsEditing] = useState(false)
  
  // Dados do usuário
  const [userData, setUserData] = useState({
    nome: 'João Silva',
    email: 'joao.silva@email.com',
    telefone: '(11) 99999-9999',
    empresa: 'Tech Solutions Ltda.',
    cargo: 'Diretor Jurídico',
    cpf: '123.456.789-00',
    dataNascimento: '15/03/1985'
  })

  // Dados de assinatura
  const subscriptionData = {
    plano: 'Profissional',
    status: 'Ativa',
    vencimento: '10/11/2025',
    limiteContratos: '5 por mês',
    usadoEsteMes: '2 contratos',
    renovacao: 'Automática'
  }

  // Histórico de uso
  const usageHistory = [
    { data: '01/10/2025', acao: 'Análise de contrato', contrato: 'Contrato de Prestação de Serviços.pdf' },
    { data: '28/09/2025', acao: 'Análise de contrato', contrato: 'Contrato de Locação.docx' },
    { data: '25/09/2025', acao: 'Download de relatório', contrato: 'Contrato de Confidencialidade.pdf' },
    { data: '20/09/2025', acao: 'Análise de contrato', contrato: 'Termo de Aditamento.docx' }
  ]

  const handleSave = () => {
    setIsEditing(false)
    // Aqui iria a lógica para salvar no backend
    alert('Dados atualizados com sucesso!')
  }

  const handleCancel = () => {
    setIsEditing(false)
    // Resetar dados (em uma aplicação real, buscaria do estado anterior)
  }

  const handleInputChange = (field: string, value: string) => {
    setUserData(prev => ({
      ...prev,
      [field]: value
    }))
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
      padding: '16px 0'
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
      padding: '40px 20px'
    },
    profileHeader: {
      background: 'white',
      padding: '40px',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      marginBottom: '30px',
      display: 'flex',
      alignItems: 'center',
      gap: '30px',
      flexWrap: 'wrap' as const
    },
    avatar: {
      width: '100px',
      height: '100px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '36px',
      fontWeight: 'bold'
    },
    profileInfo: {
      flex: 1
    },
    profileName: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#2d3748',
      marginBottom: '8px'
    },
    profileEmail: {
      fontSize: '18px',
      color: '#718096',
      marginBottom: '12px'
    },
    profileBadge: {
      background: '#c6f6d5',
      color: '#22543d',
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '600',
      display: 'inline-block'
    },
    tabs: {
      display: 'flex',
      gap: '8px',
      background: 'white',
      padding: '8px',
      borderRadius: '12px',
      marginBottom: '30px',
      border: '1px solid #e2e8f0',
      flexWrap: 'wrap' as const
    },
    tab: {
      padding: '12px 24px',
      borderRadius: '8px',
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontWeight: '600',
      color: '#718096',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap' as const
    },
    tabActive: {
      background: '#667eea',
      color: 'white'
    },
    contentCard: {
      background: 'white',
      padding: '30px',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      marginBottom: '20px'
    },
    sectionTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#2d3748'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '8px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#4a5568'
    },
    input: {
      padding: '12px 16px',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '16px',
      background: 'white'
    },
    inputDisabled: {
      background: '#f7fafc',
      color: '#718096'
    },
    buttonGroup: {
      display: 'flex',
      gap: '12px',
      marginTop: '20px'
    },
    button: {
      padding: '12px 24px',
      borderRadius: '8px',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s'
    },
    buttonPrimary: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    },
    buttonSecondary: {
      background: 'white',
      color: '#4a5568',
      border: '1px solid #e2e8f0'
    },
    subscriptionCard: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '30px',
      borderRadius: '20px',
      marginBottom: '20px'
    },
    subscriptionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '20px',
      flexWrap: 'wrap' as const,
      gap: '15px'
    },
    subscriptionTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '8px'
    },
    subscriptionStatus: {
      background: 'rgba(255,255,255,0.2)',
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '600'
    },
    subscriptionGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '20px'
    },
    subscriptionItem: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '4px'
    },
    subscriptionLabel: {
      fontSize: '14px',
      opacity: 0.8
    },
    subscriptionValue: {
      fontSize: '18px',
      fontWeight: '600'
    },
    upgradeButton: {
      background: 'white',
      color: '#667eea',
      padding: '12px 24px',
      borderRadius: '8px',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px'
    },
    historyList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '12px'
    },
    historyItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      transition: 'all 0.2s'
    },
    historyInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    historyIcon: {
      color: '#667eea',
      fontSize: '20px'
    },
    historyDetails: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '4px'
    },
    historyAction: {
      fontWeight: '600',
      color: '#2d3748'
    },
    historyContract: {
      color: '#718096',
      fontSize: '14px'
    },
    historyDate: {
      color: '#718096',
      fontSize: '14px'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    statCard: {
      background: 'white',
      padding: '25px',
      borderRadius: '15px',
      border: '1px solid #e2e8f0',
      textAlign: 'center' as const
    },
    statNumber: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#667eea',
      marginBottom: '8px'
    },
    statLabel: {
      color: '#718096',
      fontSize: '14px'
    },
    dangerZone: {
      background: '#fed7d7',
      border: '1px solid #feb2b2',
      padding: '25px',
      borderRadius: '12px',
      marginTop: '30px'
    },
    dangerTitle: {
      color: '#742a2a',
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '12px'
    },
    dangerText: {
      color: '#742a2a',
      marginBottom: '16px',
      fontSize: '14px'
    },
    dangerButton: {
      background: '#e53e3e',
      color: 'white',
      padding: '10px 20px',
      borderRadius: '6px',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px'
    }
  }

  return (
    <div style={styles.container}>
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
        {/* Profile Header */}
        <div style={styles.profileHeader}>
          <div style={styles.avatar}>
            {userData.nome.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <div style={styles.profileInfo}>
            <h1 style={styles.profileName}>{userData.nome}</h1>
            <p style={styles.profileEmail}>{userData.email}</p>
            <span style={styles.profileBadge}>Plano {subscriptionData.plano}</span>
          </div>
        </div>

        {/* Stats */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>14</div>
            <div style={styles.statLabel}>Contratos Analisados</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>87%</div>
            <div style={styles.statLabel}>Taxa de Utilização</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>R$ 7.1k</div>
            <div style={styles.statLabel}>Economia Estimada</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>28</div>
            <div style={styles.statLabel}>Dias Restantes</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'dados' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('dados')}
          >
            👤 Dados Pessoais
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'assinatura' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('assinatura')}
          >
            💳 Assinatura
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'historico' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('historico')}
          >
            📊 Histórico
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'seguranca' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('seguranca')}
          >
            🔒 Segurança
          </button>
        </div>

        {/* Dados Pessoais */}
        {activeTab === 'dados' && (
          <div style={styles.contentCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={styles.sectionTitle}>Dados Pessoais</h2>
              {!isEditing ? (
                <button 
                  style={{...styles.button, ...styles.buttonPrimary}}
                  onClick={() => setIsEditing(true)}
                >
                  ✏️ Editar Dados
                </button>
              ) : null}
            </div>

            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Nome Completo</label>
                <input
                  type="text"
                  value={userData.nome}
                  onChange={(e) => handleInputChange('nome', e.target.value)}
                  style={{
                    ...styles.input,
                    ...(!isEditing ? styles.inputDisabled : {})
                  }}
                  disabled={!isEditing}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  value={userData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  style={{
                    ...styles.input,
                    ...(!isEditing ? styles.inputDisabled : {})
                  }}
                  disabled={!isEditing}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Telefone</label>
                <input
                  type="tel"
                  value={userData.telefone}
                  onChange={(e) => handleInputChange('telefone', e.target.value)}
                  style={{
                    ...styles.input,
                    ...(!isEditing ? styles.inputDisabled : {})
                  }}
                  disabled={!isEditing}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>CPF</label>
                <input
                  type="text"
                  value={userData.cpf}
                  onChange={(e) => handleInputChange('cpf', e.target.value)}
                  style={{
                    ...styles.input,
                    ...(!isEditing ? styles.inputDisabled : {})
                  }}
                  disabled={!isEditing}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Empresa</label>
                <input
                  type="text"
                  value={userData.empresa}
                  onChange={(e) => handleInputChange('empresa', e.target.value)}
                  style={{
                    ...styles.input,
                    ...(!isEditing ? styles.inputDisabled : {})
                  }}
                  disabled={!isEditing}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Cargo</label>
                <input
                  type="text"
                  value={userData.cargo}
                  onChange={(e) => handleInputChange('cargo', e.target.value)}
                  style={{
                    ...styles.input,
                    ...(!isEditing ? styles.inputDisabled : {})
                  }}
                  disabled={!isEditing}
                />
              </div>
            </div>

            {isEditing && (
              <div style={styles.buttonGroup}>
                <button style={{...styles.button, ...styles.buttonPrimary}} onClick={handleSave}>
                  💾 Salvar Alterações
                </button>
                <button style={{...styles.button, ...styles.buttonSecondary}} onClick={handleCancel}>
                  ❌ Cancelar
                </button>
              </div>
            )}
          </div>
        )}

        {/* Assinatura */}
        {activeTab === 'assinatura' && (
          <div>
            <div style={styles.subscriptionCard}>
              <div style={styles.subscriptionHeader}>
                <div>
                  <h2 style={styles.subscriptionTitle}>Plano {subscriptionData.plano}</h2>
                  <p>Gerencie sua assinatura e veja os benefícios do seu plano</p>
                </div>
                <span style={styles.subscriptionStatus}>{subscriptionData.status}</span>
              </div>

              <div style={styles.subscriptionGrid}>
                <div style={styles.subscriptionItem}>
                  <span style={styles.subscriptionLabel}>Próximo Vencimento</span>
                  <span style={styles.subscriptionValue}>{subscriptionData.vencimento}</span>
                </div>
                <div style={styles.subscriptionItem}>
                  <span style={styles.subscriptionLabel}>Limite de Contratos</span>
                  <span style={styles.subscriptionValue}>{subscriptionData.limiteContratos}</span>
                </div>
                <div style={styles.subscriptionItem}>
                  <span style={styles.subscriptionLabel}>Usado Este Mês</span>
                  <span style={styles.subscriptionValue}>{subscriptionData.usadoEsteMes}</span>
                </div>
                <div style={styles.subscriptionItem}>
                  <span style={styles.subscriptionLabel}>Renovação</span>
                  <span style={styles.subscriptionValue}>{subscriptionData.renovacao}</span>
                </div>
              </div>

              <button style={styles.upgradeButton}>
                🚀 Fazer Upgrade do Plano
              </button>
            </div>

            <div style={styles.contentCard}>
              <h2 style={styles.sectionTitle}>Histórico de Pagamentos</h2>
              <p style={{ color: '#718096', marginBottom: '20px' }}>
                Seu histórico de pagamentos estará disponível aqui.
              </p>
            </div>
          </div>
        )}

        {/* Histórico */}
        {activeTab === 'historico' && (
          <div style={styles.contentCard}>
            <h2 style={styles.sectionTitle}>Histórico de Atividade</h2>
            <div style={styles.historyList}>
              {usageHistory.map((item, index) => (
                <div key={index} style={styles.historyItem}>
                  <div style={styles.historyInfo}>
                    <span style={styles.historyIcon}>
                      {item.acao.includes('Análise') ? '📄' : '📥'}
                    </span>
                    <div style={styles.historyDetails}>
                      <div style={styles.historyAction}>{item.acao}</div>
                      <div style={styles.historyContract}>{item.contrato}</div>
                    </div>
                  </div>
                  <div style={styles.historyDate}>{item.data}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Segurança */}
        {activeTab === 'seguranca' && (
          <div style={styles.contentCard}>
            <h2 style={styles.sectionTitle}>Configurações de Segurança</h2>
            
            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Alterar Senha</label>
                <input
                  type="password"
                  placeholder="Nova senha"
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Confirmar Senha</label>
                <input
                  type="password"
                  placeholder="Confirmar nova senha"
                  style={styles.input}
                />
              </div>
            </div>

            <button style={{...styles.button, ...styles.buttonPrimary, marginBottom: '30px'}}>
              🔐 Atualizar Senha
            </button>

            {/* Danger Zone */}
            <div style={styles.dangerZone}>
              <h3 style={styles.dangerTitle}>Zona de Perigo</h3>
              <p style={styles.dangerText}>
                Ao excluir sua conta, todos os seus dados serão permanentemente removidos. 
                Esta ação não pode ser desfeita.
              </p>
              <button style={styles.dangerButton}>
                🗑️ Excluir Minha Conta
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}