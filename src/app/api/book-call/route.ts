import { NextResponse } from 'next/server'
import { sendBookingNotifications } from '@/lib/bookCall'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, message, date, dateFormatted, time, meetingType } = body

    if (!name || !email || !date || !time || !meetingType) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const result = await sendBookingNotifications({
      name,
      email,
      message,
      date,
      dateFormatted,
      time,
      meetingType,
    })

    if (!result.success) {
      return NextResponse.json(result, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Booking confirmed successfully',
    })
  } catch (error) {
    console.error('Error processing booking:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process booking' },
      { status: 500 }
    )
  }
}
