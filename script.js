const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const result = document.getElementById("result");
const sound = document.getElementById("sound");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    let input_word = document.getElementById("input_word").value;
    fetch(`${url}${input_word}`)
        .then((response) => response.json())
        .then((data) => {
            console.log(data);

            if (!Array.isArray(data)) {
                result.innerHTML = `<div class="error">
                    <h3> Word Not Found</h3>
                    <p>${data.message || "No definition available."}</p>
                </div>`;
                sound.removeAttribute("src");
                return;
            }
            let defs = data[0].meanings[0].definitions
                .map(d => `<li><p>${d.definition}</p></li>`)
                .join("");

            result.innerHTML = `<div class="word">
            <h2>${input_word}</h2>
                <button onclick="playSound()" ><i class="fa-regular fa-circle-play" id="icon"></i></button>
                </div>
                <div class="details">
                    <p>${data[0].meanings[0].partOfSpeech}</p>
                    <p>${data[0].phonetic}</p>
                    </div>
                <div class="word_meaning">
                <ol>${defs}</ol>
                </div>
                <div class="word_example">
                     <p>${data[0].meanings[0].definitions[0].example || "No such example for this "}</p> 
                </div>`

                let audioSrc = data[0].phonetics.find(p => p.audio)?.audio;
                if (audioSrc) sound.setAttribute("src", audioSrc);
                else sound.removeAttribute("src");});
});

function playSound(){
    sound.play();
}