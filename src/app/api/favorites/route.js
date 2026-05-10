import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { mockStore } from '@/lib/mockStore';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_for_redchilli_admin_panel';

export async function POST(req) {
  try {
    const token = req.cookies.get('user_token')?.value;
    if (!token) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const verified = await jwtVerify(token, new TextEncoder().encode(JWT_SECRET));
    const phone = verified.payload.phone;
    
    const { itemId } = await req.json();
    const db = await connectDB();

    if (!db) {
      const userIndex = mockStore.users.findIndex(u => u.phone === phone);
      if (userIndex > -1) {
        const hasFav = mockStore.users[userIndex].favorites.includes(itemId);
        if (hasFav) {
          mockStore.users[userIndex].favorites = mockStore.users[userIndex].favorites.filter(id => id !== itemId);
        } else {
          mockStore.users[userIndex].favorites.push(itemId);
        }
        return NextResponse.json({ success: true, data: mockStore.users[userIndex].favorites });
      }
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    const user = await User.findOne({ phone });
    if (!user) return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });

    const index = user.favorites.indexOf(itemId);
    if (index > -1) {
      user.favorites.splice(index, 1);
    } else {
      user.favorites.push(itemId);
    }
    await user.save();

    return NextResponse.json({ success: true, data: user.favorites });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
