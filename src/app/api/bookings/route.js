import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { sendBookingMail } from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();
    const bookings = await Booking.find().sort({ createdAt: -1 }).limit(50);
    return NextResponse.json(bookings);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, destination, date, travelers, notes } = body || {};

    if (!name || !email || !destination) {
      return NextResponse.json(
        { error: 'name, email, and destination are required' },
        { status: 400 }
      );
    }

    await connectDB();
    const booking = await Booking.create({ name, email, destination, date, travelers, notes });

    sendBookingMail(booking).catch((err) =>
      console.error('Mail send failed:', err.message)
    );

    return NextResponse.json(booking, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}
