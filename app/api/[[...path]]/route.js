import { NextResponse } from 'next/server'

// Simple health check endpoint
export async function GET(request) {
  const { pathname } = new URL(request.url)
  
  if (pathname === '/api/health') {
    return NextResponse.json({ 
      status: 'ok',
      message: 'EdGlide API is running',
      timestamp: new Date().toISOString()
    })
  }
  
  return NextResponse.json({ 
    error: 'Not found' 
  }, { status: 404 })
}

export async function POST(request) {
  return NextResponse.json({ 
    error: 'Not implemented' 
  }, { status: 501 })
}