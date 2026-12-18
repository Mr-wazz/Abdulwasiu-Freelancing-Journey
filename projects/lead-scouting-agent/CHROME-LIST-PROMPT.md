# LEAN prompt for the Claude Chrome extension (copy everything below the line)
# The extension ONLY copies names and website addresses. Abdulwasiu pastes the list to Claude, who runs the heavy checks.

---

Go to Google Maps. For each search below, scroll the results list until at least 40 businesses are loaded (or the list ends). Do NOT open any business website. Do NOT visit anything except Google Maps. Only read and copy.

For each business in the list, copy:
Business name | Website address (the full address shown on its Google Maps card, or NONE) | Phone | Rating | Number of reviews | Status (OPEN, CLOSED NOW, PERMANENTLY CLOSED, TEMPORARILY CLOSED)

Skip: PERMANENTLY CLOSED, TEMPORARILY CLOSED, no website, fewer than 20 reviews, and Facebook or Instagram pages used as the website.

Output one plain list per search, one business per line, in exactly this format:
Name | https://website.com

Under each list write the search name and how many lines. Then move to the next search without asking me. If something fails, skip to the next search and tell me which one failed at the end.

SEARCHES (in this order):
dentist in Dubai, dentist in Abu Dhabi, dentist in Sharjah, dentist in Riyadh, dentist in Jeddah, dentist in Doha, dentist in Kuwait City, dentist in Manama, dentist in Muscat,
aesthetic clinic in Dubai, aesthetic clinic in Abu Dhabi, aesthetic clinic in Riyadh, aesthetic clinic in Doha, aesthetic clinic in Kuwait City,
law firm in Dubai, law firm in Abu Dhabi, law firm in Riyadh, law firm in Doha, law firm in Kuwait City, law firm in Manama,
real estate agency in Dubai, real estate agency in Abu Dhabi, real estate agency in Sharjah, real estate agency in Doha, real estate agency in Riyadh,
physiotherapy clinic in Dubai, physiotherapy clinic in Abu Dhabi, physiotherapy clinic in Doha, physiotherapy clinic in Riyadh,
interior design studio in Dubai, interior design studio in Abu Dhabi, interior design studio in Doha, interior design studio in Riyadh,
dentist in London, dentist in Manchester, dentist in Toronto, dentist in Sydney, dentist in Houston,
law firm in London, law firm in Manchester, law firm in Toronto, law firm in Sydney,
aesthetic clinic in London, aesthetic clinic in Toronto, aesthetic clinic in Sydney, aesthetic clinic in Miami

Begin now with "dentist in Dubai". Do not summarise these instructions. Start working.
