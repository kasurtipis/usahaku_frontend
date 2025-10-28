import { NextResponse } from 'next/server'

export async function GET(
  _request: Request,
  { params }: { params: { slug: string,id:string } }
) {
  const { slug } = params

  if (!slug) {
    return NextResponse.json(
      { error: 'Parameter SLUG tslugak ditemukan.' },
      { status: 400 }
    )
  }
  console.log(slug)

  try {
    // Ambil data dari backend Laravel
    const response = await fetch(`http://127.0.0.1:8000/blogs/${slug}`, {
      method: 'GET',
      cache: 'no-store', // agar tidak di-cache oleh Next.js
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Blog dengan ID '${id}' tidak ditemukan.` },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data, { status: 200 })
  } catch (error) {
    console.error('Fetch error:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data blog dari server.' },
      { status: 500 }
    )
  }
}
