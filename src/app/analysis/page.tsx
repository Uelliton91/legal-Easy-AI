'use client'

import { useState } from 'react'

export default function AnalysisResults() {
  const [activeTab, setActiveTab] = useState('resumo')

  // Dados mockados da análise
  const analysisData = {
    contrato: {
      nome: 'Contrato de Prestação de Serviços.pdf',
      dataUpload: '01/10/2025 14:30',
      tamanho: '2.4 MB',
      paginas: 8,
      clausulas: 14
    },
    resumo: {
      geral: 'Contrato padrão de prestação de serviços com cláusulas comerciais típicas. O documento estabelece os termos para fornecimento contínuo de serviços de consultoria.',
      tipoContrato: 'Prestação de Serviços Contínuos',
      partes: {
        contratante: 'Empresa ABC Ltda.',
        contratada: 'Consultoria XYZ S.A.'
      },
      vigencia: '12 meses, com renovação automática',
      valor: 'R$ 15.000,00 mensais'
    },
    pontosAtencao: [
      {
        titulo: 'Cláusula de Multa Abusiva',
        descricao: 'A multa por rescisão antecipada é de 50% do valor total do contrato, podendo ser considerada abusiva.',
        severidade: 'alta',
        recomendacao: 'Sugerimos negociar a redução para no máximo 30%.',
        clausula: 'Cláusula 7.2'
      },
      {
        titulo: 'Prazo de Pagamento Extenso',
        descricao: 'O prazo para pagamento é de 60 dias, acima do comum no mercado (30 dias).',
        severidade: 'media',
        recomendacao: 'Recomendamos negociar para 30 dias.',
        clausula: 'Cláusula 5.1'
      },
      {
        titulo: 'Confidencialidade Indefinida',
        descricao: 'A cláusula de confidencialidade não tem prazo determinado de vigência.',
        severidade: 'baixa',
        recomendacao: 'Sugerimos incluir prazo de 2 anos após o término do contrato.',
        clausula: 'Cláusula 9.3'
      }
    ],
    clausulasPrincipais: [
      { nome: 'Objeto do Contrato', status: 'ok' },
      { nome: 'Prazo de Vigência', status: 'ok' },
      { nome: 'Valor e Forma de Pagamento', status: 'atencao' },
      { nome: 'Confidencialidade', status: 'atencao' },
      { nome: 'Propriedade Intelectual', status: 'ok' },
      { nome: 'Rescisão e Multas', status: 'critico' },
      { nome: 'Foro Eleito', status: 'ok' }
    ],
    metrics: {
      riscoGeral: 'Moderado',
      pontosPositivos: 8,
      pontosAtencao: 3,
      clausulasCriticas: 1
    }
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
    userName: {
      color: '#4a5568',
      fontWeight: '600'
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
    headerCard: {
      background: 'white',
      padding: '30px',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      marginBottom: '30px'
    },
    contratoTitle: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#2d3748',
      marginBottom: '8px'
    },
    contratoInfo: {
      display: 'flex',
      gap: '20px',
      color: '#718096',
      fontSize: '14px',
      flexWrap: 'wrap' as const
    },
    infoItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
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
    metrics: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    metricCard: {
      background: 'white',
      padding: '25px',
      borderRadius: '15px',
      border: '1px solid #e2e8f0',
      textAlign: 'center' as const
    },
    metricValue: {
      fontSize: '32px',
      fontWeight: 'bold',
      marginBottom: '8px'
    },
    metricLabel: {
      color: '#718096',
      fontSize: '14px'
    },
    riscoAlto: { color: '#e53e3e' },
    riscoModerado: { color: '#dd6b20' },
    riscoBaixo: { color: '#38a169' },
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
    resumoText: {
      color: '#4a5568',
      lineHeight: '1.6',
      fontSize: '16px',
      marginBottom: '20px'
    },
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '20px'
    },
    infoCard: {
      background: '#f7fafc',
      padding: '20px',
      borderRadius: '12px',
      border: '1px solid #e2e8f0'
    },
    infoLabel: {
      fontSize: '14px',
      color: '#718096',
      marginBottom: '8px'
    },
    infoValue: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#2d3748'
    },
    pontosList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '16px'
    },
    pontoCard: {
      padding: '20px',
      borderRadius: '12px',
      border: '1px solid #e2e8f0',
      background: 'white'
    },
    pontoHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '12px'
    },
    pontoTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#2d3748',
      marginBottom: '4px'
    },
    pontoClausula: {
      fontSize: '14px',
      color: '#718096',
      background: '#edf2f7',
      padding: '4px 8px',
      borderRadius: '4px'
    },
    pontoDescricao: {
      color: '#4a5568',
      lineHeight: '1.5',
      marginBottom: '12px'
    },
    pontoRecomendacao: {
      background: '#f0fff4',
      padding: '16px',
      borderRadius: '8px',
      border: '1px solid #9ae6b4'
    },
    recomendacaoTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#22543d',
      marginBottom: '8px'
    },
    recomendacaoText: {
      color: '#22543d',
      fontSize: '14px',
      lineHeight: '1.5'
    },
    severidadeAlta: { borderLeft: '4px solid #e53e3e' },
    severidadeMedia: { borderLeft: '4px solid #dd6b20' },
    severidadeBaixa: { borderLeft: '4px solid #38a169' },
    clausulasGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '12px'
    },
    clausulaCard: {
      padding: '16px',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      textAlign: 'center' as const,
      transition: 'all 0.2s'
    },
    clausulaOk: { background: '#f0fff4', borderColor: '#9ae6b4' },
    clausulaAtencao: { background: '#fefcbf', borderColor: '#faf089' },
    clausulaCritico: { background: '#fed7d7', borderColor: '#feb2b2' },
    clausulaNome: {
      fontSize: '14px',
      fontWeight: '600',
      marginBottom: '8px',
      color: '#2d3748'
    },
    clausulaStatus: {
      fontSize: '12px',
      fontWeight: '600',
      padding: '4px 8px',
      borderRadius: '12px'
    },
    statusOk: { background: '#c6f6d5', color: '#22543d' },
    statusAtencao: { background: '#faf089', color: '#744210' },
    statusCritico: { background: '#fed7d7', color: '#742a2a' },
    actionButtons: {
      display: 'flex',
      gap: '12px',
      marginTop: '30px',
      flexWrap: 'wrap' as const
    },
    button: {
      padding: '12px 24px',
      borderRadius: '8px',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s',
      textDecoration: 'none',
      display: 'inline-block',
      textAlign: 'center' as const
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
    buttonSuccess: {
      background: '#48bb78',
      color: 'white'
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
            <span style={styles.userName}>Olá, João!</span>
            <a href="/dashboard" style={styles.backButton}>
              Voltar ao Dashboard
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Header Card */}
        <div style={styles.headerCard}>
          <h1 style={styles.contratoTitle}>{analysisData.contrato.nome}</h1>
          <div style={styles.contratoInfo}>
            <div style={styles.infoItem}>
              <span>📅</span>
              <span>Analisado em: {analysisData.contrato.dataUpload}</span>
            </div>
            <div style={styles.infoItem}>
              <span>📊</span>
              <span>{analysisData.contrato.paginas} páginas</span>
            </div>
            <div style={styles.infoItem}>
              <span>📝</span>
              <span>{analysisData.contrato.clausulas} cláusulas</span>
            </div>
            <div style={styles.infoItem}>
              <span>💾</span>
              <span>{analysisData.contrato.tamanho}</span>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div style={styles.metrics}>
          <div style={styles.metricCard}>
            <div style={{
              ...styles.metricValue,
              ...(analysisData.metrics.riscoGeral === 'Alto' ? styles.riscoAlto : 
                   analysisData.metrics.riscoGeral === 'Moderado' ? styles.riscoModerado : styles.riscoBaixo)
            }}>
              {analysisData.metrics.riscoGeral}
            </div>
            <div style={styles.metricLabel}>Risco Geral</div>
          </div>
          <div style={styles.metricCard}>
            <div style={styles.metricValue}>{analysisData.metrics.pontosPositivos}</div>
            <div style={styles.metricLabel}>Pontos Positivos</div>
          </div>
          <div style={styles.metricCard}>
            <div style={styles.metricValue}>{analysisData.metrics.pontosAtencao}</div>
            <div style={styles.metricLabel}>Pontos de Atenção</div>
          </div>
          <div style={styles.metricCard}>
            <div style={styles.metricValue}>{analysisData.metrics.clausulasCriticas}</div>
            <div style={styles.metricLabel}>Cláusulas Críticas</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'resumo' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('resumo')}
          >
            📋 Resumo Executivo
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'pontos' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('pontos')}
          >
            ⚠️ Pontos de Atenção
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'clausulas' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('clausulas')}
          >
            📑 Cláusulas Principais
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'recomendacoes' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('recomendacoes')}
          >
            💡 Recomendações
          </button>
        </div>

        {/* Content */}
        {activeTab === 'resumo' && (
          <div style={styles.contentCard}>
            <h2 style={styles.sectionTitle}>Resumo Executivo</h2>
            <p style={styles.resumoText}>{analysisData.resumo.geral}</p>
            
            <div style={styles.infoGrid}>
              <div style={styles.infoCard}>
                <div style={styles.infoLabel}>Tipo de Contrato</div>
                <div style={styles.infoValue}>{analysisData.resumo.tipoContrato}</div>
              </div>
              <div style={styles.infoCard}>
                <div style={styles.infoLabel}>Contratante</div>
                <div style={styles.infoValue}>{analysisData.resumo.partes.contratante}</div>
              </div>
              <div style={styles.infoCard}>
                <div style={styles.infoLabel}>Contratada</div>
                <div style={styles.infoValue}>{analysisData.resumo.partes.contratada}</div>
              </div>
              <div style={styles.infoCard}>
                <div style={styles.infoLabel}>Vigência</div>
                <div style={styles.infoValue}>{analysisData.resumo.vigencia}</div>
              </div>
              <div style={styles.infoCard}>
                <div style={styles.infoLabel}>Valor Mensal</div>
                <div style={styles.infoValue}>{analysisData.resumo.valor}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pontos' && (
          <div style={styles.contentCard}>
            <h2 style={styles.sectionTitle}>Pontos de Atenção Identificados</h2>
            <div style={styles.pontosList}>
              {analysisData.pontosAtencao.map((ponto, index) => (
                <div 
                  key={index}
                  style={{
                    ...styles.pontoCard,
                    ...(ponto.severidade === 'alta' ? styles.severidadeAlta : 
                         ponto.severidade === 'media' ? styles.severidadeMedia : styles.severidadeBaixa)
                  }}
                >
                  <div style={styles.pontoHeader}>
                    <div>
                      <h3 style={styles.pontoTitle}>{ponto.titulo}</h3>
                      <span style={styles.pontoClausula}>{ponto.clausula}</span>
                    </div>
                  </div>
                  <p style={styles.pontoDescricao}>{ponto.descricao}</p>
                  <div style={styles.pontoRecomendacao}>
                    <div style={styles.recomendacaoTitle}>Recomendação:</div>
                    <div style={styles.recomendacaoText}>{ponto.recomendacao}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'clausulas' && (
          <div style={styles.contentCard}>
            <h2 style={styles.sectionTitle}>Análise das Cláusulas Principais</h2>
            <div style={styles.clausulasGrid}>
              {analysisData.clausulasPrincipais.map((clausula, index) => (
                <div 
                  key={index}
                  style={{
                    ...styles.clausulaCard,
                    ...(clausula.status === 'ok' ? styles.clausulaOk : 
                         clausula.status === 'atencao' ? styles.clausulaAtencao : styles.clausulaCritico)
                  }}
                >
                  <div style={styles.clausulaNome}>{clausula.nome}</div>
                  <div style={{
                    ...styles.clausulaStatus,
                    ...(clausula.status === 'ok' ? styles.statusOk : 
                         clausula.status === 'atencao' ? styles.statusAtencao : styles.statusCritico)
                  }}>
                    {clausula.status === 'ok' ? '✅ OK' : 
                     clausula.status === 'atencao' ? '⚠️ Atenção' : '❌ Crítico'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'recomendacoes' && (
          <div style={styles.contentCard}>
            <h2 style={styles.sectionTitle}>Recomendações Gerais</h2>
            <div style={styles.pontosList}>
              {analysisData.pontosAtencao.map((ponto, index) => (
                <div key={index} style={styles.pontoCard}>
                  <h3 style={styles.pontoTitle}>{ponto.titulo}</h3>
                  <p style={styles.pontoDescricao}>{ponto.recomendacao}</p>
                </div>
              ))}
            </div>
            
            {/* BOTÕES DE AÇÃO - AGORA COM LINK PARA O CHAT */}
            <div style={styles.actionButtons}>
              <button style={{...styles.button, ...styles.buttonPrimary}}>
                📥 Baixar Relatório Completo
              </button>
              <a 
                href="/chat" 
                style={{
                  ...styles.button, 
                  ...styles.buttonSecondary,
                  textDecoration: 'none'
                }}
              >
                💬 Tirar Dúvidas com IA
              </a>
              <button style={{...styles.button, ...styles.buttonSuccess}}>
                ✍️ Gerar Minuta de Revisão
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}