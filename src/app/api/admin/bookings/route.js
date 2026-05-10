import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Booking from '@/models/Booking';
import { jwtVerify } from 'jose';
import { mockStore } from '@/lib/mockStore';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_for_redchilli_admin_panel';

async function verifyAuth(req) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(JWT_SECRET));
    return true;
  } catch (err) {
    return false;
  }
}

export async function PUT(req) {
  try {
    const isAuth = await verifyAuth(req);
    if (!isAuth) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const db = await connectDB();
    const body = await req.json();
    const { id, status } = body;

    if (!db) {
      const bIndex = mockStore.bookings.findIndex(b => b._id === id);
      if (bIndex > -1) mockStore.bookings[bIndex].status = status;
      return NextResponse.json({ success: true, data: mockStore.bookings[bIndex] });
    }

    const updatedBooking = await Booking.findByIdAndUpdate(id, { status }, { new: true });
    return NextResponse.json({ success: true, data: updatedBooking });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
