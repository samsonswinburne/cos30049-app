export default function ViewResult(props) {
    return(
        <>
            <div>
                <p>This email is {props.data["label"] ? "spam" : "unlikely to be spam"}</p>

                <p>{props.data["spamChance"] * 100}% Chance of spam</p>
                <p>{JSON.stringify(props.data["visualisations"]["features"])}</p>
                <p>{JSON.stringify(props.data["visualisations"]["mini_clusters"])}</p>
            </div>
            <button onClick={() => props.setState(0)}/>
        </>
    );
}