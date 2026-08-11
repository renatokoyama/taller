"use client"
import { useState, useEffect } from "react";

export default function DocsPage(){
  const [documents, setDocuments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [language, setLanguage]= useState("all");
  const [loading, setLoading]= useState(false);

  useEffect(() => {
    async function loadDocuments(){
      try{
        setLoading(true);
        const response = await fetch('/api/docs');
        console.log("response", response);
        const docsResponse = await response.json();        

        console.log({docsResponse});
        setDocuments(docsResponse.documents)
      }
      catch{
        // TODO: set error
      }finally{
        setLoading(false)
      }
    }

    loadDocuments();
  }, [])

  
  if(loading ){
    return <div> Loading</div>
  }

  return <div>
    <h2> Documents</h2>
    <input type="text" onChange={(e)=>{setSearchTerm(e.value)}}></input>
    <div>
      {documents.map((document)=>(
        <div key={ document.id}>
          <h3>
            { document.title}
          </h3>
          <p>
            { document.body}
          </p>
          <p>
            {document.language}
          </p>
        </div> 
      ))}
    </div>
  </div>
}
