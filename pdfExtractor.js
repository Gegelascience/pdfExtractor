import {GeminiExtractorPdfClient} from "./lib/geminiClient.js";

const btn = document.getElementById("extractData")
const spinner = document.getElementById("spinner")
const formTagElements = document.getElementById("extractForm").elements;


btn.addEventListener("click", async (e) => {
    e.preventDefault();


    //form check
    if (document.getElementsByName("pdfFile").length === 0 || document.getElementsByName("pdfFile")[0].files.length === 0) {
        alert("Veuillez sélectionner un fichier PDF");
        return;
    }

    /*if (formTagElements["extractPrompt"].value.length === 0) {
        alert("Veuillez saisir les instructions d'extraction personnalisées");
        return;
    }*/

    if (formTagElements["structedOutput"].value.length === 0) {
        alert("Veuillez saisir le schéma JSON");
        return;
    }

    chrome.storage.local.get(["my_gemini_log_key","gemini_model"]).then((result) => {

        const GOOGLE_API_KEY = result.my_gemini_log_key;
        const GEMINI_MODEL = result.gemini_model;

        const geminiClient = new GeminiExtractorPdfClient(GOOGLE_API_KEY,GEMINI_MODEL);

        const fReader = new FileReader();
        console.log(document.getElementsByName("pdfFile"))
        fReader.readAsDataURL(document.getElementsByName("pdfFile")[0].files[0]);
        fReader.onloadend = function(event){

            const dataImg = event.target.result;

            console.log("dataImg", dataImg);
            console.log("dataImg", dataImg.split("base64,")[1]);

            spinner.hidden = false;

            
            //const prompt = formTagElements["extractPrompt"].value;
            const prompt = `Extract the following data from the PDF file according to the provided JSON schema.
            Ensure the extracted data is accurate and complete based on the content of the PDF.
            Provide the output strictly in JSON format as per the schema, without any additional text or explanations.`;

            const jsonschema = formTagElements["structedOutput"].value 

            geminiClient.extractData(prompt,jsonschema, dataImg.split("base64,")[1] ).then((analyse) => {
                console.log("Analyse", analyse);
                document.getElementById("analyse").innerText = JSON.stringify(analyse, null, 2);

            }).catch((error) => {
                console.error('Error:', error.message);
                alert("Erreur lors de l'analyse du pdf");
            }).finally(() => {
                spinner.hidden = true;
            })
        }
    });
});