import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { isAuthenticated } from "@/lib/auth";
import { isGitHubConfigured, commitFileToGitHub } from "@/lib/github";

export async function POST(request: Request) {
  const loggedIn = await isAuthenticated();
  if (!loggedIn) {
    return NextResponse.json(
      { error: "Sesi login berakhir. Silakan login ulang." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "Tidak ada file foto yang dipilih." }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = path.extname(file.name) || ".jpg";
    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 30);

    const fileName = `${safeBase || "foto"}-${Date.now()}${ext}`;
    const repoPath = `public/assets/${fileName}`;

    if (isGitHubConfigured()) {
      const base64 = buffer.toString("base64");
      await commitFileToGitHub(
        repoPath,
        base64,
        `chore(assets): upload ${fileName} via Admin Panel`
      );

      const owner = process.env.GITHUB_OWNER!;
      const repo = process.env.GITHUB_REPO!;
      const branch = process.env.GITHUB_BRANCH || "main";
      const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/public/assets/${fileName}`;

      return NextResponse.json({
        url: rawUrl,
        localUrl: `/assets/${fileName}`,
        repoPath,
        mode: "github",
      });
    }

    const localDir = path.join(process.cwd(), "public", "assets");
    await fs.mkdir(localDir, { recursive: true });
    await fs.writeFile(path.join(localDir, fileName), buffer);

    return NextResponse.json({
      url: `/assets/${fileName}`,
      repoPath,
      mode: "local",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Gagal mengunggah foto.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
