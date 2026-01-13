import { NextRequest, NextResponse } from 'next/server';
import details from '@/data/details.json';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ code: string }> }
) {
    const { code } = await params;
    const upperCode = code.toUpperCase();
    const data = (details as any)[upperCode];

    if (!data) {
        return NextResponse.json({ error: 'Stock not found' }, { status: 404 });
    }

    return NextResponse.json(data);
}
