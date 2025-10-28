"use client"
import GetSimple from "@/app/components/GetSimple";
import {useEffect, useState} from "react";


export default function Home() {
    const [data, setData] = useState(null);
    const [dataInputVisible, setDataInputVisible] = useState(true);
    useEffect(() => {
        console.log("I am called when the data variable changes.")
        setDataInputVisible(false);
    }, [data])
  return (
    <>
    <div>
        {dataInputVisible && <GetSimple setData={setData}/>}

    </div>
    </>
  );
}
