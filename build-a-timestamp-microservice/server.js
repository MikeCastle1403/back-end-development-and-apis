import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

function handleDateRequest(req, res) {
  let dateString = req.params.date;
  let date;

  // Si no se proporciona fecha, usar la hora actual
  if (!dateString) {
    date = new Date();
  } else {
    // Si el string es un número puro (timestamp), convertirlo a número
    if (!isNaN(dateString) && /^-?\d+$/.test(dateString)) {
      date = new Date(parseInt(dateString));
    } else {
      date = new Date(dateString);
    }
  }

  // Verificar si la fecha es inválida
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // Responder con el formato requerido
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
}

// Rutas compatibles con Express v5 para manejar con y sin parámetro
app.get("/api/:date", handleDateRequest);
app.get("/api", handleDateRequest);

// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});