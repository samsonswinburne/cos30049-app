"use client"
import {useState} from "react";




const emailPlaceholder = "Enter the email of the sender";
const namePlaceholder = "Enter the name of the sender";
const subjectPlaceholder = "Enter the subject of the email";
const bodyPlaceholder = "Enter the body of the email";

const emailPattern = /\b[A-Z0-9._%+\-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;



export default function GetSimple(props) {

    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");

    const submitEmail = async () => {
        console.log("I WAS CALLED")
        let myEmail = name + "<" + email +  ">";
        console.log("CALLED")
        console.log("EMAIL")

        const response = await fetch("http://localhost:8000/api/simple", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({email: email, body: body, subject: subject})
        })
        const data = await response.json();
        console.log(data);
        props.setData(data);
        props.setState(2);
    }

    return (
        <>
            <div className="grid grid-cols-1 gap-y-5 mt-1">
                <input onChange={(e)=>setEmail(e.target.value)} value={email} placeholder={emailPlaceholder} className="btn-primary" />
                <input onChange={(e)=>setName(e.target.value)} value={name} placeholder={namePlaceholder} className="btn-primary"/>
                <input onChange={(e)=>setSubject(e.target.value)} value={subject} placeholder={subjectPlaceholder} className="btn-primary"/>
                <input onChange={(e)=>setBody(e.target.value)} value={body} placeholder={bodyPlaceholder} className="btn-primary"/>
            </div>
            <button onClick={submitEmail}>Submit</button>

        </>
    );
}