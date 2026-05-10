import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { mockStore } from '@/lib/mockStore';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_for_redchilli_admin_panel';

export async function GET(req) {
  try {
    const token = req.cookies.get('user_token')?.value;
    if (!token) {
      return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 });
    }

    const verified = await jwtVerify(token, new TextEncoder().encode(JWT_SECRET));
    const phone = verified.payload.phone;

    const db = await connectDB();
    let user;

    if (!db) {
      user = mockStore.users.find(u => u.phone === phone);
    } else {
      user = await User.findOne({ phone });
    }

    if (!user) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: user });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Invalid token' }, { status: 401 });
  }
}
