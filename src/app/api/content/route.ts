import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSiteData, saveSiteData } from "@/lib/content";
import { SiteData } from "@/types/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getSiteData();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const loggedIn = await isAuthenticated();
  if (!loggedIn) {
    return NextResponse.json(
      { error: "Sesi login berakhir. Silakan login ulang." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as SiteData;
    const mode = await saveSiteData(body);
    return NextResponse.json({ success: true, mode });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Gagal menyimpan data.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
