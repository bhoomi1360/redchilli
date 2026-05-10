import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import { mockStore } from '@/lib/mockStore';

export async function GET(req, { params }) {
  try {
    const { orderId } = await params;
    
    if (!orderId) {
      return NextResponse.json({ success: false, error: 'Order ID is required' }, { status: 400 });
    }

    const db = await connectDB();
    
    let order;
    if (!db) {
      order = mockStore.orders.find(o => o.orderId === orderId.toUpperCase());
    } else {
      order = await Order.findOne({ orderId: orderId.toUpperCase() });
    }

    if (!order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }

    // Return safe data (don't expose full address/phone here unless auth'd, but for now we keep it simple)
    const safeOrder = {
      orderId: order.orderId,
      status: order.status,
      items: order.items,
      totalAmount: order.totalAmount,
      createdAt: order.createdAt,
    };

    return NextResponse.json({ success: true, data: safeOrder });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
