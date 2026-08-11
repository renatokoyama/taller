
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    // Parse the incoming JSON body
    const data = await request.json(); 
    // Log or process data (e.g., save to a database)
    console.log("Received data:", data);

    const {id, body} = data;
    if(!id || !body){
      return NextResponse.json({ error: 'Id and body are required' }, { status: 400 });
    }

    const sentences = body.split(' ');
     const summary =sentences.slice(0,2).join(" ");
    // Return a success response
    return NextResponse.json({ 
      id, 
      summary,
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
