# Lab 10: Fetch, JSON and jQuery

## What fetch does on a 404

When the server returns 404, fetch doesnt throw, the request still completed. So it resolves where ok is false and status 404. This means i have to check response.ok myself and throw own error.

## .text() vs .html()

.text() inserts string a plain text, while .html() parses it like innerHTML

## AI use

I used co-pilot for suggestions and also helped me debug an issue I couldn't figure out in the end.