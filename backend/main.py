from fastapi import FastAPI
from pydantic import BaseModel
import process_input
app = FastAPI()


class SimpleRequest(BaseModel):
    email: str
    body: str
    subject: str

class MLInput:
    def __init__(self, urls, non_alphanumeric_punctuation_coefficient, email_in_name, contains_sexual_word,
                 capital_coefficient, email_length, domain_match, whitespace_coefficient, contains_currency,
                 contains_obfuscated_word):
        self.urls = urls
        self.non_alphanumeric_punctuation_coefficient = non_alphanumeric_punctuation_coefficient
        self.email_in_name = email_in_name
        self.contains_sexual_word = contains_sexual_word
        self.capital_coefficient = capital_coefficient
        self.email_length = email_length
        self.domain_match = domain_match
        self.whitespace_coefficient = whitespace_coefficient
        self.contains_currency = contains_currency
        self.contains_obfuscated_word = contains_obfuscated_word

@app.get("/")
async def root():
    return {"message": "Hello World"}


@app.get("/hello/{name}")
async def say_hello(name: str):
    return {"message": f"Hello {name}"}


@app.post("/api/simple")
async def get_api_result(request: SimpleRequest):
    # should probably define own variables for email, subject, body because its a bit of a ceebs writing them out each time
    email_name, name = (
        process_input.get_email_and_name(request.email))

    email_in_name = (
        process_input.get_email_in_name(email_name, name))

    non_alphanumeric_punctuation_coefficient = (
        process_input.get_non_alphanumeric_punctuation_coefficient(request.body, request.subject))

    capital_coefficient = (
        process_input.get_capital_coefficient(request.body, request.subject))

    email_length = (
        len(request.body))

    whitespace_coefficient = (
        process_input.get_whitespace_coefficient(request.body))

    contains_sexual_word = (
        process_input.get_contains_sexual_word(request.body, request.subject))

    links = (
        process_input.get_links(request.body))

    urls = len(links)

    domain_matches = (
        process_input.get_domain_matches(urls, request.email))

    contains_currency = (
        process_input.get_contains_currency(request.subject, request.body))

    contains_obfuscated_word = (
        process_input.get_contains_obfuscated_word(request.subject, request.body))

    x = MLInput(urls, non_alphanumeric_punctuation_coefficient, email_in_name, contains_sexual_word,
                capital_coefficient, email_length, domain_matches, whitespace_coefficient,
                contains_currency, contains_obfuscated_word)


    return {"message": "hello"}
