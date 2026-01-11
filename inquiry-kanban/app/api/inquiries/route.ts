import { NextRequest, NextResponse } from 'next/server';
import { sampleInquiries } from '../../../lib/data';

export async function GET(request: NextRequest) {
  try {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay

    const searchParams = request.nextUrl.searchParams;
    const clientName = searchParams.get('clientName') || '';
    const minValue = parseInt(searchParams.get('minValue') || '0');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    let filtered = [...sampleInquiries];

    // Apply filters
    if (clientName) {
      filtered = filtered.filter(inquiry =>
        inquiry.clientName.toLowerCase().includes(clientName.toLowerCase())
      );
    }

    if (minValue > 0) {
      filtered = filtered.filter(inquiry => inquiry.potentialValue >= minValue);
    }

    if (startDate) {
      const start = new Date(startDate);
      filtered = filtered.filter(inquiry => new Date(inquiry.eventDate) >= start);
    }

    if (endDate) {
      const end = new Date(endDate);
      filtered = filtered.filter(inquiry => new Date(inquiry.eventDate) <= end);
    }

    return NextResponse.json(filtered);
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return NextResponse.json(
      { error: 'Failed to fetch inquiries' },
      { status: 500 }
    );
  }
}