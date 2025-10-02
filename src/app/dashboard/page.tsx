'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const [isDragging, setIsDragging] = useState(false)
  const router = useRouter()

  const handleUpload = (file: File) => {
    // Detectar tipo de contrato pelo nome do arquivo
    const nome = file.name.toLowerCase()
    let tipoContrato = 'Contrato Comercial'
    if (nome.includes('compra') || nome.includes('venda')) tipoContrato = 'Compra e Venda'
    if (nome.includes('locação') || nome.includes('locacao')) tipoContrato = 'Locação'
    if (nome.includes('prestação') || nome.includes('prestacao')) tipoContrato = 'Prestação de Serviços'
    if (nome.includes('confidencialidade')) tipoContrato = 'Confidencialidade'
    if (nome.includes('trabalho')) tipoContrato = 'Trabalho'

    // Criar dados do contrato
    const contratoData = {
      nome: file.name,
      dataUpload: new Date().toLocaleString('pt-BR'),
      tamanho: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
      paginas: Math.floor(Math.random() * 10) + 3,
      clausulas: Math.floor(Math.random() * 15) + 8,
      tipoContrato: tipoContrato,
      contratante: 'Empresa Contratante Ltda.',
      contratada: 'Empresa Contratada S.A.',
      vigencia: '12 meses',
      valor: 'R$ ' + (Math.floor(Math.random() * 20000) + 5000) + ',00 mensais'
    }

    // Redirecionar para análise com os dados
    const queryString = new URLSearchParams(contratoData).toString()
    router.push(`/analysis?${queryString}`)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) handleUpload(files[0])
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) handleUpload(files[0])
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <header style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '16px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'inherit' }}>
            <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>⚖️</div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#2d3748' }}>LegalEase AI</div>
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ color: '#4a5568', fontWeight: '600' }}>Olá, João!</span>
            <a href="/profile" style={{ color: '#667eea', textDecoration: 'none' }}>Meu Perfil</a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        
        {/* Welcome Card */}
        <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '40px', borderRadius: '20px', marginBottom: '30px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '10px' }}>Bem-vindo ao Dashboard</h1>
          <p style={{ fontSize: '18px', opacity: 0.9 }}>Analise seus contratos com inteligência artificial em segundos</p>
        </div>

        {/* Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          {[
            { value: '12', label: 'Contratos Analisados' },
            { value: '3', label: 'Em Análise' },
            { value: '98%', label: 'Satisfação' },
            { value: 'R$ 5.200', label: 'Economia Estimada' }
          ].map((metric, index) => (
            <div key={index} style={{ background: 'white', padding: '25px', borderRadius: '15px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>{metric.value}</div>
              <div style={{ color: '#718096', fontSize: '14px' }}>{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Upload Section */}
        <div style={{ background: 'white', padding: '30px', borderRadius: '20px', border: '1px solid #e2e8f0', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#2d3748' }}>Analisar Novo Contrato</h2>
          <div
            style={{
              border: '2px dashed #cbd5e0',
              borderRadius: '12px',
              padding: '40px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s',
              background: isDragging ? '#f0f4ff' : '#f7fafc',
              borderColor: isDragging ? '#667eea' : '#cbd5e0'
            }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <div style={{ fontSize: '48px', marginBottom: '16px', color: '#a0aec0' }}>📄</div>
            <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#4a5568' }}>Arraste e solte seu arquivo aqui</div>
            <div style={{ color: '#718096', marginBottom: '16px' }}>ou clique para selecionar</div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
              {['PDF', 'DOCX', 'DOC', 'Máx. 10MB'].map((type, index) => (
                <span key={index} style={{ background: '#edf2f7', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', color: '#4a5568' }}>
                  {type}
                </span>
              ))}
            </div>
            
            <button style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>
              Procurar Arquivos
            </button>
            
            <input
              id="file-input"
              type="file"
              accept=".pdf,.doc,.docx"
              style={{ display: 'none' }}
              onChange={handleFileSelect}
            />
          </div>
        </div>

        {/* Recent Contracts */}
        <div style={{ background: 'white', padding: '30px', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#2d3748' }}>Contratos Recentes</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { nome: 'Contrato de Prestação de Serviços.pdf', data: '01/10/2025', status: 'Analisado' },
              { nome: 'Contrato de Locação.docx', data: '30/09/2025', status: 'Pendente' }
            ].map((contract, index) => (
              <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ fontWeight: '600', color: '#2d3748' }}>{contract.nome}</div>
                  <div style={{ fontSize: '14px', color: '#718096' }}>{contract.data}</div>
                </div>
                <div style={{ 
                  padding: '4px 12px', 
                  borderRadius: '12px', 
                  fontSize: '12px', 
                  fontWeight: '600',
                  background: contract.status === 'Analisado' ? '#c6f6d5' : '#fefcbf',
                  color: contract.status === 'Analisado' ? '#22543d' : '#744210'
                }}>
                  {contract.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}