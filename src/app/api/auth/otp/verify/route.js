import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/mockStore';

export async function POST(req) {
  try {
    const { phone, code } = await req.json();

    if (!phone || !code) {
      return NextResponse.json({ success: false, error: 'Phone and code are required' }, { status: 400 });
    }

    const otpEntry = mockStore.otps.find(o => o.phone === phone && o.code === code);

    if (!otpEntry) {
      return NextResponse.json({ success: false, error: 'Invalid OTP' }, { status: 400 });
    }

    if (new Date() > new Date(otpEntry.expiresAt)) {
      return NextResponse.json({ success: false, error: 'OTP expired' }, { status: 400 });
    }

    // Clear the OTP after successful verification
    mockStore.otps = mockStore.otps.filter(o => o.phone !== phone);

    // Check if user exists to decide the next step
    const user = mockStore.users.find(u => u.phone === phone);

    return NextResponse.json({
      success: true,
      isNewUser: !user,
      message: 'OTP verified'
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
