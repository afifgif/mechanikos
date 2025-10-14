import { NextResponse } from 'next/server';
import { getServicePillar, getHomepage } from '@/lib/api';

export async function GET() {
  try {
    const [servicePillar, homepage] = await Promise.all([
      getServicePillar(),
      getHomepage()
    ]);

    return NextResponse.json({
      success: true,
      data: {
        servicePillar,
        homepage,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}
