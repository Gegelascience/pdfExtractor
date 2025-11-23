
export class GeminiExtractorPdfClient {
    constructor(apiKey,model) {
        this.apiKey = apiKey;
        this.model = model
    }

    async extractData(prompt,responseJsonSchema, fileData) {
        
        const payload = {
            "system_instruction":{
                "parts":[
                    {
                        "text":"You are a helpful assistant that extracts text from PDF file."
                    }
                ],
            },
            "contents": {
                "parts":[
                    {
                        "inline_data": {
                            "mime_type":"application/pdf",
                            "data": fileData 
                        }
                    },
                    {
                        "text": prompt
                    }
                ]
            },
            "generationConfig":{
                "response_mime_type": "application/json",
                "response_schema": JSON.parse(responseJsonSchema),
            }
        };
        
        
        
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?` + new URLSearchParams({
            key: this.apiKey
        }).toString();

        const response =await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=UTF-8',
            },
            body: JSON.stringify(payload),
        })
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const dataGemini =await response.json()
        console.log("dataGemini", dataGemini);
        const jsonTableData = JSON.parse(dataGemini.candidates[0].content.parts[0].text);
        return jsonTableData;
    }
}