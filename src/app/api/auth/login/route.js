import { NextResponse } from 'next/server';
import { SignJWT } from 'jose';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { mockStore } from '@/lib/mockStore';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_for_redchilli_admin_panel';

export async function POST(req) {
  try {
    const { phone, name, email } = await req.json();

    if (!phone) {
      return NextResponse.json({ success: false, error: 'Phone number is required' }, { status: 400 });
    }

    const db = await connectDB();
    let user;

    if (!db) {
      user = mockStore.users.find(u => u.phone === phone);
      if (!user) {
        user = {
          _id: `mock_user_${Date.now()}`,
          name: name || 'New User',
          phone,
          email,
          loyaltyPoints: 50, // 50 Bonus points for signing up
          favorites: [],
          createdAt: new Date().toISOString()
        };
        mockStore.users.push(user);
      }
    } else {
      user = await User.findOne({ phone });
      if (!user) {
        user = await User.create({
          name: name || 'New User',
          phone,
          email,
          loyaltyPoints: 50
        });
      }
    }

    // Generate JWT
    const token = await new SignJWT({ userId: user._id, phone: user.phone, role: 'user' })
      .setProtectedHeader({ alg: 'HS256' })
      .setExpirationTime('30d')
      .sign(new TextEncoder().encode(JWT_SECRET));

    // Set cookie
    const response = NextResponse.json({ success: true, data: user, message: 'Logged in successfully' });
    response.cookies.set('user_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60 // 30 days
    });

    return response;
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
