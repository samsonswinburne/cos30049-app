import DBScanGraph from "@/app/components/DBScanGraph";
import SpamPercentagePie from "@/app/components/SpamPercentagePie";

export default function ViewResult(props) {
    return(
        <>
            <div>
                <p>This email is {props.data["label"] ? "spam" : "unlikely to be spam"}</p>

                <p>{props.data["spamChance"] * 100}% Chance of spam</p>
                <p>{JSON.stringify(props.data["visualisations"]["features"])}</p>

                <DBScanGraph data={props.data["visualisations"]["mini_clusters"]}/>
                <SpamPercentagePie spamChance={props.data["spamChance"]}/>
            </div>
            <button onClick={() => props.setState(0)}/>
        </>
    );
}