"use client"
import GetSimple from "@/app/components/GetSimple";
import {useState} from "react";


export default function Home() {
    const [data, setData] = useState(null);
  return (
    <>
    <div>
        <GetSimple setData={setData}/>
    </div>
    </>
  );
}
