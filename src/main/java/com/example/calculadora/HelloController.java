package com.example.calculadora;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HelloController {
    @PostMapping(
            path ="/calculadora",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)

    public Map<String ,String> calculadora (@RequestBody Map<String, String>datos){
        String nombre = datos.get("nombre");
        String apellidop = datos.get("apellidop");
        String apellidom=datos.get("apellidom");
        String direccion = datos.get("correo");

        String mensaje = "El resultado es: "+nombre;
        return Map.of("mensaje",mensaje);
    }
}

