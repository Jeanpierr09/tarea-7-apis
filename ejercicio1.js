import fetch from "node-fetch";

async function traducirAYoda(texto) {
  try {
    const response = await fetch("https://api.funtranslations.com/translate/yoda.json", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: texto }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(`API error: ${data.error.message || 'Unknown error'}`);
    }

    return data.contents.translated;
  } catch (error) {
    throw new Error("Error al traducir el texto: " + error.message);
  }
}

const texto = "You must learn the ways of the force";

traducirAYoda(texto)
  .then(traducido => {
    console.log("Texto original: ", texto);
    console.log("Texto traducido al idioma de Yoda: ", traducido);
  })
  .catch(error => {
    console.error(error.message);
  });