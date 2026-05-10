import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Menu from '@/models/Menu';
import { menuItems } from '@/data/menuData';

export async function GET() {
  try {
    await connectDB();
    
    // Check if menu already has items
    const count = await Menu.countDocuments();
    if (count > 0) {
      return NextResponse.json({ success: true, message: 'Database already seeded', count });
    }

    // Seed the database
    const itemsToInsert = menuItems.map(item => {
      // Remove id since mongo will add _id
      const { id, ...rest } = item;
      return rest;
    });

    await Menu.insertMany(itemsToInsert);

    return NextResponse.json({ success: true, message: 'Database seeded successfully', count: itemsToInsert.length });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
