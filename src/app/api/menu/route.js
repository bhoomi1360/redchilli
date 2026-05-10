import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Menu from '@/models/Menu';
import { menuItems } from '@/data/menuData'; // Fallback data

export async function GET(req) {
  try {
    const db = await connectDB();
    if (!db) {
      // Fallback to static data
      return NextResponse.json({ success: true, data: menuItems });
    }
    const dbMenuItems = await Menu.find({});
    // If DB is connected but empty, also fallback
    if (dbMenuItems.length === 0) {
       return NextResponse.json({ success: true, data: menuItems });
    }
    return NextResponse.json({ success: true, data: dbMenuItems });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(req) {
  try {
    const db = await connectDB();
    const body = await req.json();
    if (!db) {
      // Mock success if no DB
      return NextResponse.json({ success: true, data: { ...body, _id: Date.now().toString() } }, { status: 201 });
    }
    const menuItem = await Menu.create(body);
    return NextResponse.json({ success: true, data: menuItem }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
