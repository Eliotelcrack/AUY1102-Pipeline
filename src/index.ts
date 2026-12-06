export * from './value-object';

/**
 * Las credenciales se leen desde variables de entorno: nunca se escriben
 * en el codigo ni se suben al repositorio.
 *
 * La funcion no se ejecuta al importar el paquete. Antes, importar `src`
 * disparaba una peticion HTTP y en Node 14 reventaba con
 * `ReferenceError: fetch is not defined`, arrastrando a todas las suites.
 */
export function fetchData(apiKey = process.env.API_KEY): void {
  if (!apiKey) {
    throw new Error('Falta la variable de entorno API_KEY');
  }

  fetch(`https://api.example.com/data?api_key=${apiKey}`)
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error('Error:', error));
}
