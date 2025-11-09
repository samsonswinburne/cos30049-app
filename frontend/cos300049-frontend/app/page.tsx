"use client"
import GetSpamChance from "@/app/components/GetSpamChance";
import {useEffect, useState} from "react";
import ViewResult from "@/app/components/ViewResult";
import Alert from "@mui/material/Alert";
import ResultsPages from "@/app/components/ResultsPages";

// state 0 = home page
// state 1 = data input page
// state 2 = data view page
// state 3 = maybe data list page
export default function Home() {
    const [data, setData] = useState(null);
    const [state, setState] = useState(0);
    const [healthy, setHealthy] = useState(null);
    const [healthData, setHealthData] = useState(null);

    const getHealthy = async () => {
        try {
            const res = await fetch("http://localhost:8000/health");
            if (!res.ok) throw new Error("Response not ok");

            const json = await res.json();
            if (json.hasOwnProperty("healthy")) {
                setHealthy(json.healthy);
            }else{
                // @ts-ignore
                setHealthy(false);
            }
            setHealthData(json);
        } catch (error) {
            // @ts-ignore
            setHealthy(false);
            setTimeout(getHealthy, 2000);
        }
    };
    useEffect(() => {
        getHealthy();
    }, []);

  return (
    <>
    <div>
        {
            !healthy && (
                <Alert variant="filled" severity="error" className="w-1/2 justify-self-center">
                    {
                        healthData
                            ? `Backend unhealthy: Model healthy: ${healthData["model"]}. Scaler healthy: ${healthData["scaler"]}. Cluster Info healthy: ${healthData["cluster_info"]}. DB Healthy: ${healthData["db"]}`
                            : "Cannot connect to backend — retrying..."
                    }
                </Alert>
            )
        }
        {
            (healthy && state == 0) && <Alert variant="filled" severity="success" className="w-1/2 justify-self-center">Connected to backend</Alert>
        }
        {// we will chage the state == 0 and make it a component instead was just trying to give a simple layout
        }
        {state == 0 && <div className="justify-center text-center flex items-center flex-col gap-5">
            <h1>Machine learning powered spam detection</h1>
            <p>Made by Samson Kemp, Sharjeel Wasim, Alex Phan</p>
            <button onClick={()=>setState(1)}> Lookup email</button>
            <button onClick={()=>setState(3)}>View Previous Results</button>
        </div>}
        {state == 1 && <GetSpamChance setData={setData} setState={setState}/>}
        {(state == 2 || state == 4 )&& <ViewResult data={data} setState={setState} state={state}/>}
        {state == 3 &&  <ResultsPages setState = {setState} setData={setData}/> }
        {(state > 4 || state < 0) && <p>A state error has occured</p>}
    </div>
    </>
  );
}
