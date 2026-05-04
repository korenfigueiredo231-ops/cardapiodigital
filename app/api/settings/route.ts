import { createClient } from "@/lib/supabase/server"
import { NextRequest, NextResponse } from "next/server"

export interface Settings {
  delivery_fee: number
  free_delivery_minimum: number
  delivery_enabled: boolean
  card_fee_percentage: number
  card_fee_enabled: boolean
  whatsapp_phone: string | null
  whatsapp_message: string
  schedule_enabled: boolean
  allow_pre_order: boolean
  weekdays_open: string
  weekdays_close: string
  weekdays_closed: boolean
  saturday_open: string
  saturday_close: string
  saturday_closed: boolean
  sunday_open: string | null
  sunday_close: string | null
  sunday_closed: boolean
  pix_key: string | null
  pix_name: string
}

// GET - Buscar configurações
export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from("settings")
      .select("*")
      .eq("id", 1)
      .single()
    
    if (error) {
      // Se não existir, criar configuração padrão
      if (error.code === "PGRST116") {
        const { data: newData, error: insertError } = await supabase
          .from("settings")
          .insert({ id: 1 })
          .select()
          .single()
        
        if (insertError) {
          return NextResponse.json({ error: insertError.message }, { status: 500 })
        }
        
        return NextResponse.json(newData)
      }
      
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json(data)
  } catch (error) {
    console.error("Erro ao buscar configurações:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

// PUT - Atualizar configurações
export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient()
    const body = await request.json()
    
    const { data, error } = await supabase
      .from("settings")
      .update({
        ...body,
        updated_at: new Date().toISOString()
      })
      .eq("id", 1)
      .select()
      .single()
    
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json(data)
  } catch (error) {
    console.error("Erro ao atualizar configurações:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
