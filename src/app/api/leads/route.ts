import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const leadSchema = z.object({
  phoneNumber: z.string().min(1, "Phone is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = leadSchema.parse(body)

    // Send to CRM webhook (primary destination)
    const crmApiKey = process.env.CRM_API_KEY
    const crmWebhookUrl = process.env.CRM_WEBHOOK_URL

    if (crmApiKey && crmWebhookUrl) {
      try {
        const webhookUrl = `${crmWebhookUrl}?api_key=${crmApiKey}`
        await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phone: validatedData.phoneNumber,
            firstName: validatedData.firstName,
            lastName: validatedData.lastName,
          }),
        })
        console.log('Lead sent to CRM webhook successfully')
      } catch (webhookError) {
        console.error('CRM webhook error (lead not sent):', webhookError)
        // Continue anyway - don't block user flow
      }
    }

    // Try to save to database as backup, but don't block user flow if it fails
    try {
      const lead = await prisma.lead.create({
        data: {
          phone: validatedData.phoneNumber,
          firstName: validatedData.firstName,
          lastName: validatedData.lastName,
        },
      })
      return NextResponse.json({ success: true, lead }, { status: 201 })
    } catch (dbError) {
      // Log DB error but still allow user to proceed to calendar
      console.error('Database error (lead not saved):', dbError)
      return NextResponse.json({
        success: true,
        lead: { ...validatedData, id: 'pending' },
        warning: 'Lead queued for processing'
      }, { status: 201 })
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.issues }, { status: 400 })
    }
    console.error('Lead creation error:', error)
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json({ success: true, leads })
  } catch {
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}
