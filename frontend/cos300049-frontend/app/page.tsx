"use client"
import GetSimple from "@/app/components/GetSimple";
import {useEffect, useState} from "react";
import ViewResult from "@/app/components/ViewResult";

// state 0 = home page
// state 1 = data input page
// state 2 = data view page
// state 3 = maybe data list page
export default function Home() {
    const [data, setData] = useState({"label":0, "spamChance":0});
    const [state, setState] = useState(0);


  return (
    <>
    <div>
        {// we will chage the state == 0 and make it a component instead was just trying to give a simple layout}
        }
        {state == 0 && <><h1>Home Page</h1> <p>This is a place to input data and such</p> <p onClick={()=>setState(1)}> Go to data input page</p></>}
        {state == 1 && <GetSimple setData={setData} setState={setState}/>}
        {state == 2 && <ViewResult data={data} setState={setState}/>}
        {(state > 2 || state < 0) && <p>A state error has occured</p>}
    </div>
    </>
  );
}
