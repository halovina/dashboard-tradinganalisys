import { NextResponse } from 'next/server';
import stocks from '@/data/stocks.json';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('q')?.toUpperCase();

    if (search) {
        const filtered = stocks.filter(s =>
            s.code.includes(search) ||
            s.name.toUpperCase().includes(search)
        );
        return NextResponse.json(filtered);
    }

    return NextResponse.json(stocks);
}
