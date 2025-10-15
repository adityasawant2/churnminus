import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://wasjmnvohkxrxsikuslp.supabase.co"
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
const supabase = createClient(supabaseUrl, supabaseKey)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      first_name,
      last_name,
      work_email,
      company_name,
      company_website,
      role,
      newsletter_status,
      budget,
      preferred_service,
      message,
      source = "website",
      utm,
      consent = true,
    } = body || {}

    if (!first_name || !last_name || !work_email || !company_name || !company_website) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // sanitize enums
    const normalizeRole = (val: any) => {
      if (!val) return null
      const v = String(val).toLowerCase()
      if (v.includes("founder")) return "Founder"
      if (v.includes("marketing")) return "Marketing"
      if (v.includes("growth")) return "Growth"
      return "Other"
    }
    const normalizeStatus = (val: any) => {
      if (!val) return null
      const v = String(val)
      return ["none", "occasional", "improve"].includes(v) ? v : null
    }
    const normalizeBudget = (val: any) => {
      if (!val) return null
      const v = String(val)
      return ["50-75", "100-200", "200+"].includes(v) ? v : null
    }
    const normalizeService = (val: any) => {
      if (!val) return null
      const v = String(val)
      // Accept new AI automation services and legacy values for backward compatibility
      const allowed = [
        "leadgen",
        "outreach",
        "inbound-agent",
        "full-funnel",
        // legacy
        "content",
        "design",
        "crm",
      ]
      return allowed.includes(v) ? v : null
    }

    const { data, error } = await supabase.from("leads").insert([
      {
        first_name,
        last_name,
        work_email,
        company_name,
        company_website,
        role: normalizeRole(role),
        newsletter_status: normalizeStatus(newsletter_status),
        budget: normalizeBudget(budget),
        preferred_service: normalizeService(preferred_service),
        message: message ?? null,
        source,
        utm: utm ?? null,
        consent,
      },
    ]).select("id").single()

    if (error) {
      console.error("Supabase insert error", error)
      return NextResponse.json({ error: "Insert failed" }, { status: 500 })
    }

    return NextResponse.json({ ok: true, lead_id: data?.id }, { status: 200 })
  } catch (err) {
    console.error("/api/leads POST error", err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}


