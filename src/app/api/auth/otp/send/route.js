import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/mockStore';

export async function POST(req) {
  try {
    const { phone } = await req.json();

    // Validate phone number
    if (!phone || phone.length < 10) {
      return NextResponse.json(
        { success: false, error: 'Valid phone number is required' },
        { status: 400 }
      );
    }

    // Generate 6-digit OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    // OTP expiry time (5 minutes)
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // Remove old OTPs for same phone
    mockStore.otps = mockStore.otps.filter(o => o.phone !== phone);

    // Save new OTP
    mockStore.otps.push({
      phone,
      code: otpCode,
      expiresAt
    });

    // Fast2SMS API Key
    const apiKey = process.env.SMS_API_KEY;

    // Check if API key exists
    if (!apiKey) {
      throw new Error("SMS_API_KEY missing in .env.local");
    }

    // Send OTP using Fast2SMS Quick SMS route (more flexible than dedicated 'otp' route)
    const response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
      method: "POST",
      headers: {
        authorization: apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        route: "q",
        message: `Your Red Chilli login OTP is ${otpCode}. Valid for 5 mins.`,
        numbers: phone
      })
    });

    const data = await response.json();

    console.log("\n--- FAST2SMS RESPONSE ---");
    console.log(data);
    console.log("--------------------------\n");

    if (!data.return) {
      throw new Error(data.message || "Fast2SMS failed to send SMS");
    }

    console.log(`\n--- REAL OTP SENT ---`);
    console.log(`To: +91 ${phone}`);
    console.log(`OTP: ${otpCode}`);
    console.log(`----------------------\n`);

    return NextResponse.json({
      success: true,
      message: `OTP sent successfully to +91 ${phone.slice(0, 2)}******${phone.slice(-2)}`
    });

  } catch (error) {
    console.error("OTP SEND ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to send OTP"
      },
      { status: 500 }
    );
  }
}