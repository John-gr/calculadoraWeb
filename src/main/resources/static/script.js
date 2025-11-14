const form = document.getElementById("saludoForm");
//https://es.stackoverflow.com/questions/557280/c%C3%B3mo-usar-varios-botones-con-javascript-y-html

    document.querySelector('button[name="monedaD"]').addEventListener('click', function() {
      console.log('monedaD')
    })

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        let band=true;
        const elementos = document.querySelectorAll(".campoObligatorio");
    resp = document.querySelector(".resp");
   for (let elemento of elementos){
        if(elemento.value===""){
            event.preventDefault();
            resp.innerHTML="<p>Faltan llenar campos</p>";
            band=false;
        }
   }

        const datos = {
            nombre: document.getElementById("nombre").value,
            apellidop: document.getElementById("apellidoP").value,
            apellidom: document.getElementById("apellidoM").value,
            correo: document.getElementById("email").value
        };

        const respuesta = await fetch("/saludo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });

        const json = await respuesta.json();
        if(band){
        resp.innerHTML="<p></p>";
        document.getElementById("respuesta").textContent = json.mensaje;
    }
    });