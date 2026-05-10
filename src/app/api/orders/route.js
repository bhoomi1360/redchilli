import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import { mockStore } from '@/lib/mockStore';

export async function GET(req) {
  try {
    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ success: true, data: mockStore.orders });
    }
    const orders = await Order.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: orders });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(req) {
  try {
    const db = await connectDB();
    const body = await req.json();
    
    // Generate a short readable order ID like "RC-20260506-XXXX"
    const date = new Date().toISOString().slice(0,10).replace(/-/g,'');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `RC-${date}-${randomSuffix}`;
    
    if (!db) {
      const newMockOrder = { ...body, orderId, _id: Date.now().toString(), status: 'Pending', createdAt: new Date().toISOString() };
      mockStore.orders.unshift(newMockOrder);
      
      // Handle mock loyalty update
      const phone = body.phone;
      const userIndex = mockStore.users.findIndex(u => u.phone === phone);
      if (userIndex > -1) {
        if (body.loyaltyUsed) mockStore.users[userIndex].loyaltyPoints -= body.loyaltyUsed;
        if (body.pointsEarned) mockStore.users[userIndex].loyaltyPoints += body.pointsEarned;
      }
      
      return NextResponse.json({ success: true, data: newMockOrder }, { status: 201 });
    }

    const newOrder = await Order.create({ ...body, orderId });
    
    // Handle real loyalty update
    const user = await import('@/models/User').then(m => m.default).findOne({ phone: body.phone });
    if (user) {
      if (body.loyaltyUsed) user.loyaltyPoints -= body.loyaltyUsed;
      if (body.pointsEarned) user.loyaltyPoints += body.pointsEarned;
      await user.save();
    }
    
    return NextResponse.json({ success: true, data: newOrder }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
