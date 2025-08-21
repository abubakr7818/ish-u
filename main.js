const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const inputLang = document.getElementById("inputLang");
const outputLang = document.getElementById("outputLang");
const translateBtn = document.getElementById("translateBtn");

// Tillar ro'yxati (oddiy qilib yozib qo'ydim)
const languages = {
    "uz": "Uzbek",
    "en": "English",
    "ru": "Russian",
    "fr": "French",
    "de": "German",
    "es": "Spanish",
    "tr": "Turkish",
    "af": "Afrikaans"
};

for (let code in languages) {
    let option1 = document.createElement("option");
    let option2 = document.createElement("option");
    option1.value = option2.value = code;
    option1.textContent = option2.textContent = languages[code];
    inputLang.appendChild(option1);
    outputLang.appendChild(option2);
}

inputLang.value = "uz";
outputLang.value = "en";

translateBtn.addEventListener("click", () => {
    let text = inputText.value.trim();
    if (!text) {
        outputText.value = "Matn kiriting!";
        return;
    }

    let from = inputLang.value;
    let to = outputLang.value;


    fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`)
        .then(res => res.json())
        .then(data => {
            outputText.value = data.responseData.translatedText;
        })
        .catch(() => {
            outputText.value = "Xatolik yuz berdi!";
        });
});
