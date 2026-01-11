import { NextRequest, NextResponse } from 'next/server';
import { sampleInquiries } from '../../../../lib/data';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Await the params promise
    const { id } = await params;
    
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay

    const body = await request.json();
    const { phase } = body;

    const inquiryIndex = sampleInquiries.findIndex(inq => inq.id === id);
    
    if (inquiryIndex === -1) {
      return NextResponse.json(
        { error: 'Inquiry not found' },
        { status: 404 }
      );
    }

    // In a real app, you would update the database here
    // For demo, we'll just return success with updated data

    const updatedInquiry = {
      ...sampleInquiries[inquiryIndex],
      phase,
      updatedAt: new Date().toISOString()
    };

    return NextResponse.json({
      message: 'Inquiry updated successfully',
      inquiry: updatedInquiry
    });
  } catch (error) {
    console.error('Error updating inquiry:', error);
    return NextResponse.json(
      { error: 'Failed to update inquiry' },
      { status: 500 }
    );
  }
}