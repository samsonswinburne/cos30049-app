"use client"
import {useState} from "react";




const emailPlaceholder = "Enter the email of the sender";
const namePlaceholder = "Enter the name of the sender";
const subjectPlaceholder = "Enter the subject of the email";
const bodyPlaceholder = "Enter the body of the email";

const emailPattern = /\b[A-Z0-9._%+\-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;



export default function GetSpamChance(props) {

    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");

    const submitEmail = async () => {
        let myEmail = name + " <" + email +  ">";

        const response = await fetch("http://localhost:8000/api/getPrediction", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({email: myEmail, body: body, subject: subject, advanced: 1})
        })
        const data = await response.json();
        console.log(data);
        props.setData(data);
        props.setState(2);
    }

    return (
        <>
            <h1 className="text-center pt-1">Check an email for spam!</h1>
            <div className="grid grid-cols-1 gap-y-5 mt-1">
                <input onChange={(e)=>setEmail(e.target.value)} value={email} placeholder={emailPlaceholder} className="btn-primary" />
                <input onChange={(e)=>setName(e.target.value)} value={name} placeholder={namePlaceholder} className="btn-primary"/>
                <input onChange={(e)=>setSubject(e.target.value)} value={subject} placeholder={subjectPlaceholder} className="btn-primary"/>
                <input onChange={(e)=>setBody(e.target.value)} value={body} placeholder={bodyPlaceholder} className="btn-primary"/>
            </div>
            <div className="w-full flex justify-center gap-y-5 mt-2">
                <button className="hover:grayscale-50 ease-in-out transition:duration-500" onClick={submitEmail}>Submit</button>
            </div>


        </>
    );
}