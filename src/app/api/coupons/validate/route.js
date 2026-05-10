import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Coupon from '@/models/Coupon';
import { mockStore } from '@/lib/mockStore';

export async function POST(req) {
  try {
    const db = await connectDB();
    const body = await req.json();
    const { code, cartTotal } = body;

    if (!code) {
      return NextResponse.json({ success: false, error: 'Coupon code required' }, { status: 400 });
    }

    let coupon = null;

    if (!db) {
      coupon = mockStore.coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
    } else {
      coupon = await Coupon.findOne({ code: code.toUpperCase() });
    }

    if (!coupon) {
      return NextResponse.json({ success: false, error: 'Invalid coupon code' }, { status: 404 });
    }

    if (!coupon.isActive) {
      return NextResponse.json({ success: false, error: 'This coupon is no longer active' }, { status: 400 });
    }

    if (cartTotal < coupon.minOrderValue) {
      return NextResponse.json({ 
        success: false, 
        error: `Minimum order value of ₹${coupon.minOrderValue} required` 
      }, { status: 400 });
    }

    // Calculate discount
    let discountAmount = 0;
    if (coupon.discountType === 'percent') {
      discountAmount = (cartTotal * coupon.discountValue) / 100;
    } else {
      discountAmount = coupon.discountValue;
    }

    // Ensure discount doesn't exceed cart total
    discountAmount = Math.min(discountAmount, cartTotal);

    return NextResponse.json({ 
      success: true, 
      data: {
        code: coupon.code,
        discountAmount,
        message: `Coupon applied! Saved ₹${discountAmount}`
      } 
    });

  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
