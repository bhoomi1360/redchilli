import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Booking from '@/models/Booking';
import { mockStore } from '@/lib/mockStore';

export async function POST(req) {
  try {
    const db = await connectDB();
    const body = await req.json();

    if (!db) {
      const newMockBooking = { ...body, _id: Date.now().toString(), status: 'Pending', createdAt: new Date().toISOString() };
      mockStore.bookings.unshift(newMockBooking);
      return NextResponse.json({ success: true, data: newMockBooking }, { status: 201 });
    }

    const newBooking = await Booking.create(body);
    return NextResponse.json({ success: true, data: newBooking }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function GET(req) {
  try {
    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ success: true, data: mockStore.bookings });
    }
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: bookings });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
