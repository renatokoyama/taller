//mix of English and Spanish). Each document: id, title, language, body.
import { NextResponse } from 'next/server';

const documents = [
  {
    id: "1",
    title: "Sample 1",
    language: "en",
    body: " This is the sample test 1"
  },
  {
    id: "2",
    title: "Sample 2",
    language: "en",
    body: " This is the sample test 2"
  },
  {
    id: "3",
    title: "Sample 3",
    language: "en",
    body: " This is the sample test 3"
  },
  {
    id: "4",
    title: "Sample 4",
    language: "es",
    body: " This is the sample test 4"
  },
  {
    id: "5",
    title: "Sample 5",
    language: "es",
    body: " This is the sample test 5"
  },
  {
    id: "6",
    title: "Sample 6",
    language: "es",
    body: " This is the sample test 6"
  }  
]



export async function GET (res) {
  console.log("Backend ", documents)
  return NextResponse.json({
    success: true,
    documents: documents,
  });
}
