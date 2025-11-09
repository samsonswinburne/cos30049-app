import DBScanGraph from "@/app/components/DBScanGraph";
import SpamPercentagePie from "@/app/components/SpamPercentagePie";
import Tooltip from "@mui/material/Tooltip";
import DBScanHeader from "@/app/components/DBScanHeader";

export default function ViewResult(props) {

    const saveResults = async() =>{
        console.log("CALLED")
        try{
            const res = await fetch("http://localhost:8000/api/saveresult",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(props.data)
                });
            if(res.status === 200){
                props.setState(3);
            }

        }catch(error){
            console.log(error)
        }
    }

    return(
        <>
            <div>
                <p className="text-center"> This email is {props.data["label"] ? "likely to be spam" : "unlikely to be spam"}</p>

                <p className="text-center">{props.data["spamChance"] * 100}% Chance of spam</p>

                <div className="mt-2 mb-4">
                    <Tooltip title="This is the number of links that appear in the email" placement="top" className="max-w-full text-center">
                        <p>Urls: {props.data.visualisations.features.urls}</p>
                    </Tooltip>
                    <Tooltip title="This is the percentage of characters that are alphanumeric or punctuation" placement="top" className="max-w-full text-center">
                        <p>Non Alphanumeric: {Math.round(props.data.visualisations.features.non_alphanumeric_punctuation_coefficient * 100)}%</p>
                    </Tooltip>
                    <Tooltip title="This is how many of the characters from the xxx@email.com match the sender name" placement="top" className="max-w-full text-center">
                        <p>Email in Name: {Math.round(props.data.visualisations.features.email_in_name * 100)}%</p>
                    </Tooltip>
                    <Tooltip title="This is whether an email contains a sexual word" placement="top" className="max-w-full text-center">
                        <p>Contains sexual word: {props.data.visualisations.features.contains_sexual_word ? "True" : "False"}</p>
                    </Tooltip>
                    <Tooltip title="This is the percentage of letters that are capital letters" placement="top" className="max-w-full text-center">
                        <p>Capital Coefficient: {Math.round(props.data.visualisations.features.capital_coefficient * 100)}%</p>
                    </Tooltip>
                    <Tooltip title="This is the number of characters in the email" placement="top" className="max-w-full text-center">
                        <p>Email Length: {props.data.visualisations.features.email_length} Characters</p>
                    </Tooltip>
                    {props.data.visualisations.features.urls > 0 && <Tooltip title="This is whether the links that match the senders domain" placement="top" className="max-w-full text-center">
                        <p>Domain Matches: {props.data.visualisations.features.domain_matches.toString()}</p>
                    </Tooltip>}
                    <Tooltip title="This is the percentage of characters that are non whitespace" placement="top" className="max-w-full text-center">
                        <p>Whitespace Coefficient: {Math.round(props.data.visualisations.features.whitespace_coefficient * 100)}%</p>
                    </Tooltip>
                    <Tooltip title="This is whether an email contains a currency word or symbol" placement="top" className="max-w-full text-center">
                        <p>Contains currency: {props.data.visualisations.features.contains_currency ? "True" : "False"}</p>
                    </Tooltip>
                    <Tooltip title="This is whether an email contains an word like m0ney or s3x, using numbers to obfuscate a banned word" placement="top" className="max-w-full text-center">
                        <p>Contains obfuscated word: {props.data.visualisations.features.contains_obfuscated_word ? "True" : "False"}</p>
                    </Tooltip>
                </div>
                <div>
                    <DBScanHeader clusterData={props.data.visualisations.mini_clusters.clusters}/>
                </div>

                <div className="grid grid-cols-1 gap-y-5 mt-2">
                    <div className="w-[90vw] max-w-full mx-auto aspect-square">
                        <DBScanGraph data={props.data["visualisations"]["mini_clusters"]} />
                    </div>
                    <div className="w-[90vw] max-w-full mx-auto aspect-square">
                        <SpamPercentagePie spamChance={props.data["spamChance"]} />
                    </div>
                </div>

            </div>
            <div className="flex flex-row w-full gap-x-5 mt-2 gap-y-5 p-5">
                {props.state === 2 && <button className="grow text-center" onClick={()=>saveResults()}>Save results (publicly)</button>}
                <button className="grow text-center" onClick={() => props.setState(0)}>Go Back to Main Menu</button>
            </div>

        </>
    );
}