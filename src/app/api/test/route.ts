import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Verificar se a API Key existe
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ 
        status: 'ERRO', 
        message: 'API Key não encontrada no .env' 
      }, { status: 500 })
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
    
    const result = await model.generateContent('Responda apenas "OK" se estiver funcionando')
    const response = await result.response
    const text = response.text()
    
    return NextResponse.json({ 
      status: 'SUCESSO', 
      message: 'API Key válida!',
      response: text 
    })
  } catch (error: any) {
    return NextResponse.json({ 
      status: 'ERRO', 
      message: error.message,
      error: error.toString() 
    }, { status: 500 })
  }
}