import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Coupon from '@/models/Coupon';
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

export async function GET(req) {
  try {
    const isAuth = await verifyAuth(req);
    if (!isAuth) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ success: true, data: mockStore.coupons });
    }
    const coupons = await Coupon.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: coupons });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const isAuth = await verifyAuth(req);
    if (!isAuth) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const db = await connectDB();
    const body = await req.json();
    
    if (!db) {
      const newMockCoupon = { ...body, _id: Date.now().toString(), createdAt: new Date().toISOString() };
      mockStore.coupons.unshift(newMockCoupon);
      return NextResponse.json({ success: true, data: newMockCoupon }, { status: 201 });
    }

    const coupon = await Coupon.create(body);
    return NextResponse.json({ success: true, data: coupon }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function DELETE(req) {
  try {
    const isAuth = await verifyAuth(req);
    if (!isAuth) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    const db = await connectDB();
    if (!db) {
      mockStore.coupons = mockStore.coupons.filter(c => c._id !== id);
      return NextResponse.json({ success: true, message: 'Deleted (Mock)' });
    }

    await Coupon.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
