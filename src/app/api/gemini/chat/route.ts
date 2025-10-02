import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { message, contract } = await request.json()
    
    // Respostas simuladas da IA jurídica
    const responses: { [key: string]: string } = {
      "pontos mais críticos": "Os pontos mais críticos identificados são: 1) Cláusula de multa rescisória de 50% do valor total - recomendo negociar para no máximo 30%; 2) Prazo de pagamento de 60 dias - sugere-se 30 dias; 3) Confidencialidade sem prazo determinado - recomendo incluir vigência de 2 anos após o término.",
      "riscos": "Principais riscos contratuais: multa elevada por rescisão, prazo extenso para pagamento que impacta fluxo de caixa, e cláusulas de confidencialidade muito amplas sem limitação temporal.",
      "confidencialidade": "A cláusula de confidencialidade estabelece proteção para informações sigilosas, mas carece de prazo determinado. Na prática, isso pode criar obrigações perpetuas. Recomendo incluir prazo de 2 a 5 anos após o término do contrato.",
      "multa": "A cláusula de multa prevê 50% do valor total em caso de rescisão antecipada. Este percentual pode ser considerado abusivo perante o Código de Defesa do Consumidor e jurisprudência dos tribunais. Sugiro negociar para 20-30%.",
      "pagamento": "O prazo de 60 dias para pagamento está acima do usual no mercado (30 dias). Isso impacta negativamente o fluxo de caixa da contratada. Recomendo negociar para 30 dias.",
      "negociar": "Para melhor negociação, foque em: reduzir a multa para 30%, diminuir prazo de pagamento para 30 dias, incluir prazo na confidencialidade e revisar eventuais limitações de responsabilidade.",
      "obrigações": "Obrigações principais: Contratante - pagar honorários em dia; Contratada - prestar serviços conforme especificado, manter confidencialidade e entregar relatórios periódicos. Ambas devem agir de boa-fé."
    }

    // Encontrar resposta mais relevante
    const msgLower = message.toLowerCase()
    let response = "Como assistente jurídica da LegalEase AI, posso ajudar na análise de cláusulas contratuais, identificação de riscos e sugestões de melhorias. Sobre qual aspecto específico do contrato gostaria de conversar?"

    for (const [key, value] of Object.entries(responses)) {
      if (msgLower.includes(key)) {
        response = value
        break
      }
    }

    // Simular delay de processamento
    await new Promise(resolve => setTimeout(resolve, 1500))

    return NextResponse.json({ 
      response: response,
      status: 'success' 
    })
    
  } catch (error: any) {
    return NextResponse.json({ 
      error: 'Sistema em ajustes. Tente novamente em instantes.',
      status: 'error'
    }, { status: 500 })
  }
}