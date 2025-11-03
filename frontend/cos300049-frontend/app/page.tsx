"use client"
import GetSpamChance from "@/app/components/GetSpamChance";
import {useEffect, useState} from "react";
import ViewResult from "@/app/components/ViewResult";

// state 0 = home page
// state 1 = data input page
// state 2 = data view page
// state 3 = maybe data list page
export default function Home() {
    const [data, setData] = useState(null);
    const [state, setState] = useState(0);


  return (
    <>
    <div>
        {// we will chage the state == 0 and make it a component instead was just trying to give a simple layout}
        }
        {state == 0 && <div className="justify-center text-center flex items-center flex-col gap-5">
            <h1>Machine learning powered spam detection</h1>
            <p>Made by Samson Kemp, Sharjeel Wasim, Alex Phan</p>
            <p className="border-amber-200 border w-20 text-center hover:cursor-pointer bg-amber-100 text-black" onClick={()=>setState(1)}> Lookup email</p>
        </div>}
        {state == 1 && <GetSpamChance setData={setData} setState={setState}/>}
        {state == 2 && <ViewResult data={data} setState={setState}/>}
        {(state > 2 || state < 0) && <p>A state error has occured</p>}
    </div>
    </>
  );
}
