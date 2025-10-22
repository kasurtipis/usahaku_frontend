import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const { slug } = params

  try {
    // Fetch ke backend Laravel Anda
    const response = await fetch(`http://127.0.0.1:8000/blogs/${slug}`)

    // Jika gagal fetch (misalnya status bukan 200)
    if (!response.ok) {
      return NextResponse.json(
        { error: `Blog dengan slug '${slug}' tidak ditemukan.` },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Fetch error:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data blog dari server.' },
      { status: 500 }
    )
  }
}
