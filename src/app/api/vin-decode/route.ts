import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const vin = searchParams.get('vin');

    if (!vin || vin.length !== 17) {
      return NextResponse.json({ error: "Invalid VIN" }, { status: 400 });
    }

    const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVin/${vin}?format=json`);
    const data = await res.json();

    const results = data.Results || [];
    const extract = (variableName: string) => {
      const item = results.find((r: any) => r.Variable === variableName);
      return item ? item.Value : null;
    };

    const make = extract("Make");
    const model = extract("Model");
    const year = extract("Model Year");
    const engine = extract("Displacement (L)") || extract("Engine Number of Cylinders");

    return NextResponse.json({
      vin,
      make,
      model,
      year: year ? parseInt(year) : null,
      engine: engine ? `${engine}L` : null,
      raw: data
    });
  } catch (error) {
    console.error("VIN Decode Error:", error);
    return NextResponse.json({ error: 'Failed to decode VIN' }, { status: 500 });
  }
}
