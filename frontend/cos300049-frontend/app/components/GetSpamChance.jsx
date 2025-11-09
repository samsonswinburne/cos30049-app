"use client"
import {useEffect, useState} from "react";
import Alert from "@mui/material/Alert";
import Ajv from "ajv";



const ajv = new Ajv({ allErrors: true, strict: false });

const schema = {
    type: "object",
    required: ["label", "spamChance", "visualisations"],
    properties: {
        label: { type: "number" },
        spamChance: { type: "number" },
        visualisations: {
            type: "object",
            required: ["features", "mini_clusters"],
            properties: {
                features: {
                    type: "object",
                    properties: {
                        urls: { type: "number" },
                        non_alphanumeric_punctuation_coefficient: { type: "number" },
                        email_in_name: { type: "number" },
                        contains_sexual_word: { type: "number" },
                        capital_coefficient: { type: "number" },
                        email_length: { type: "number" },
                        domain_matches: { type: "number" },
                        whitespace_coefficient: { type: "number" },
                        contains_currency: { type: "number" },
                        contains_obfuscated_word: { type: "number" }
                    },
                    additionalProperties: false
                },
                mini_clusters: {
                    type: "object",
                    properties: {
                        clusters: {
                            type: "array",
                            items: {
                                type: "object",
                                required: ["clusterId", "avgSpam", "points", "avgUrls", "avgNAPC", "avgEmailInName", "avgContainsSexualWord", "avgCapital", "avgEmailLength", "avgWhitespace", "avgContainsCurrency"],
                                properties: {
                                    clusterId: { type: "number" },
                                    avgSpam: { type: "number" },
                                    avgUrls: { type: "number" },
                                    avgNAPC: { type: "number" },
                                    avgEmailInName: { type: "number" },
                                    avgContainsSexualWord: { type: "number" },
                                    avgCapital: { type: "number" },
                                    avgEmailLength: { type: "number" },
                                    avgWhitespace: {type: "number" },
                                    avgContainsCurrency: { type: "number" },
                                    points: {
                                        type: "array",
                                        items: {
                                            type: "object",
                                            required: ["x", "y", "spamChance"],
                                            properties: {
                                                x: { type: "number" },
                                                y: { type: "number" },
                                                spamChance: { type: "number" }
                                            },
                                            additionalProperties: false
                                        }
                                    }
                                },
                                additionalProperties: false
                            }
                        },
                    },
                    additionalProperties: false
                }
            },
            additionalProperties: false
        }
    },
    additionalProperties: false
};

const validate = ajv.compile(schema);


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

    const [emailError, setEmailError] = useState(false);
    const [emptyFields, setEmptyFields] = useState(false);
    const [requestError, setRequestError] = useState(null);

    useEffect(() => {
        setEmptyFields(name.trim() !== "" && subject.trim() !== "" && body.trim() !== "");
        }
        , [name, subject, body]);
    // an email can be sent without a name, subject, body so theoretically those can be blank.
    // we will warn the user that those fields are blank rather than stop them from sending an email like that


    const submitEmail = async () => {
        if (!emailPattern.test(email)) {
            setEmailError(true);
            return;
        } else {
            setEmailError(false);
        }

        const myEmail = `${name} <${email}>`;

        // Build query parameters
        const searchParams = new URLSearchParams({
            email: myEmail,
            body,
            subject,
            advanced: "1"
        });

        try {
            const response = await fetch(`http://localhost:8000/api/prediction?${searchParams.toString()}`, {
                method: "GET",
                headers: { "Content-Type": "application/json" } // optional for GET
            });

            if (!response.ok) {
                throw new Error(`Server error occurred: ${response.status}`);
            }

            const contentType = response.headers.get("content-type") || "";
            if (!contentType.includes("application/json")) {
                throw new Error("Response doesn't include JSON, a CORS error may have occurred");
            }

            const data = await response.json();

            if (!validate(data)) {
                throw new Error(`JSON is invalid`);
            }

            props.setData(data);
            props.setState(2);
        } catch (err) {
            setRequestError(err);
        }
    };

    return (
        <>
            <h1 className="text-center pt-1">Check an email for spam!</h1>
            {requestError && <Alert severity="error" variant="filled">{requestError.message}</Alert>}
            <div className="grid grid-cols-1 gap-y-5 mt-1">
                <input onChange={(e)=>setEmail(e.target.value)} value={email} placeholder={emailPlaceholder} className="btn-primary" />
                {emailError && <Alert className=" w-1/2 justify-self-center" severity="warning" variant="filled">Email validation failed. Format should be xxx@xxx.xxx</Alert>}
                <input onChange={(e)=>setName(e.target.value)} value={name} placeholder={namePlaceholder} className="btn-primary"/>
                <input onChange={(e)=>setSubject(e.target.value)} value={subject} placeholder={subjectPlaceholder} className="btn-primary"/>
                <textarea onChange={(e)=>setBody(e.target.value)} value={body} placeholder={bodyPlaceholder} className="btn-primary"/>
                {!emptyFields && <Alert className=" w-1/2 justify-self-center" severity="warning" variant="filled">There are currently empty input fields</Alert>}
            </div>
            <div className="w-full flex justify-center gap-y-5 mt-2">
                <button type="submit" onClick={submitEmail}>Submit</button>
            </div>


        </>
    );
}