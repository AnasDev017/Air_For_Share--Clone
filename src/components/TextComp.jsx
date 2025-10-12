import React from 'react'
import { useState,useEffect } from "react";
import { db, doc, setDoc, getDoc,deleteDoc } from "../config/firebase";
function TextComp() {
    const [text, setText] = useState("");
    const clearData = async() => {
        await deleteDoc(doc(db, "data", "text"));
        window.location.reload();
      }
      const addData = async () => {
        console.log("click");
        await setDoc(doc(db, "data", "text"), {
          text,
        });///
        // window.location.reload();
      };
      useEffect(() => {
        const getData = async () => {
          const docRef = doc(db, "data", "text");
          const docSnap = await getDoc(docRef);
    
          if (docSnap.exists()) {
            console.log("Document data:", docSnap.data().text);
            setText(docSnap.data().text)
            // console.log(text);
          } else {
            console.log("No such document!");
          }
        };
        getData();
      }, []);
  return (
<div className="flex-1 p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Text</h1>
            <p className="text-gray-400 mb-4">Type something...</p>
            <textarea
              className="w-full h-48 border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Type something..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              // onClick={handleText}
            ></textarea>
            <div className="flex justify-end mt-4 gap-3">
            <button
                className="px-8 py-2 border border-gray-300 rounded-md text-gray-400 font-semibold bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                onClick={clearData}
              >
                Clear
              </button>
              <button
                className="px-8 py-2 border border-gray-300 rounded-md text-gray-400 font-semibold bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                onClick={addData}
              >
                Save
              </button>
            </div>
          </div>
)
}

export default TextComp