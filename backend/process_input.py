import re

def get_email_and_name(email_to_process):
    print("Input:", email_to_process)

    email_match = re.findall(r"(?<=<).+?(?=>)", email_to_process)
    print("Email match:", email_match)

    if len(email_match) != 1:
        raise ValueError("Email input has incorrect regex matches for email")

    full_email = email_match[0]

    local_part = full_email.split("@")[0]
    email_letters = "".join(re.findall(r"[a-zA-Z]", local_part))

    if len(email_letters) == 0:
        raise ValueError("Email input has no letters in local part")


    name_part = email_to_process.split("<")[0]
    name_letters = "".join(re.findall(r"[a-zA-Z]", name_part))

    if len(name_letters) == 0:
        raise ValueError("Email input has no letters in name part")

    return email_letters, name_letters


def get_email_in_name(email_name,name):
    count = 0
    for letter in email_name:
        if letter.lower() in name.lower():
            count += 1
    return count / len(email_name)


def get_non_alphanumeric_punctuation_coefficient(body, subject):
    return len(re.findall(r'[a-zA-Z0-9\s.-:,?]', body + subject)) / len(re.findall(r'\S', subject + body))


def get_capital_coefficient(body, subject):
    return len(re.findall(r'[A-Z]', (body + subject))) / len(re.findall(r'[a-zA-Z]', (subject + body)))


def get_whitespace_coefficient(body):
    return len(re.findall(r'\S', body)) / len(body)

sexual_words = [

    "sex", "sexual", "xxx", "porn", "erotic", "eroticism", "nude", "naked",
    "fuck", "fucker", "cock", "pussy", "dick", "blowjob", "anal", "horny",
    "masturbation", "orgy", "slut", "whore", "bdsm", "fetish", "kink",
    "cum", "sperm", "orgasm",

    "viagra", "cialis", "levitra", "sexual enhancement", "libido", "erection",
    "erectile", "aphrodisiac", "performance enhancer", "sexual stimulant",
    "potency", "male enhancement", "female enhancement", "pills",
    "sexual therapy",

    "adult", "cam", "webcam", "dating", "escort", "sensual", "intimate",
    "pleasure", "naughty", "seduce", "temptation", "desire",
    "hot", "erotic", "sex chat", "porn site", "adult site"
]

def get_contains_sexual_word(body, subject):
    return int(any(word in (body.lower() + subject.lower()) for word in sexual_words))

def get_sender_domain(email):
    sender_domain_groups = re.findall(r'<[^@]+@([\w.-]+)>', email)
    if len(sender_domain_groups) != 1:
        raise ValueError('Email input has incorrect regex matches for sender_domain when getting the domain')
    sender_domain = sender_domain_groups[0].lower()
    return sender_domain

def get_links(body):
    urls = re.findall(r'://([A-Za-z0-9.-]+)', body)
    # need to add ends with .com / .net ect.
    urls = [url.lower() for url in urls]
    return urls
def get_domain_matches(urls, email):
    if len(urls) == 0:
        return 0
    return any(email in link for link in urls)

currency_symbols = [
    '$', '€', '£'
]
currency_words_regex_string = r'(dollar|euro|pound|money|cash)'

def get_contains_currency(subject, body):
    combined_text = f"{subject} {body}"
    symbol_found = any(sym in combined_text for sym in currency_symbols)
    # Check regex words
    word_found = bool(re.search(currency_words_regex_string, combined_text, re.IGNORECASE))
    # Combine
    return int(symbol_found or word_found)

obfuscated_word_pattern = r'\b(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]+\b'
def get_contains_obfuscated_word(subject, body):
    return int(bool(re.search(obfuscated_word_pattern, subject + " " + body, re.IGNORECASE)))