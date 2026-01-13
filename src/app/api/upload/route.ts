import { NextRequest, NextResponse } from 'next/server';
import { embedAndStoreResume } from '@/lib/vectorStore';
import { parsePDF } from '@/lib/pdf';
import { promises as fs } from 'fs';
import path from 'path';
import { prisma } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');

    if (!userId) {
      return new Response('Unauthorized', { status: 401 });
    }
    const formData = await req.formData();
    const file = formData.get('file') as File;

    // 1. Validation
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }
    if (file.type !== 'application/pdf') {
      return NextResponse.json(
        { error: 'Only PDF files are allowed' },
        { status: 400 }
      );
    }

    // 2. Convert File to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 3. Save the file
    const uploadsDir = path.join(process.cwd(), 'public', 'resumes');
    await fs.mkdir(uploadsDir, { recursive: true });
    const filePath = path.join(uploadsDir, `${userId}-${file.name}`);
    await fs.writeFile(filePath, buffer);
    const resumeUrl = `/resumes/${userId}-${file.name}`;

    // 4. Update user with resume URL
    await prisma.user.update({
      where: { id: userId },
      data: { resumeUrl },
    });

    // 5. Extract Text from PDF
    const text = await parsePDF(buffer);

    if (!text || text.length < 50) {
      return NextResponse.json(
        { error: 'Could not extract enough text from PDF.' },
        { status: 400 }
      );
    }

    const result = await embedAndStoreResume(userId, text);

    return NextResponse.json({
      success: true,
      message: 'Resume embedded successfully',
      chunks: result.chunks,
      resumeUrl: resumeUrl,
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Internal Server Error', error: (error as Error).message },
      { status: 500 }
    );
  }
}
