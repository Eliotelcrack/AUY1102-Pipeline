const express = require('express');
const bodyParser = require('body-parser');
const pug = require('pug');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.post('/', (req, res) => {
  // El dato del usuario se pasa como variable a la plantilla en vez de
  // concatenarlo dentro del codigo de la plantilla. Asi Pug lo escapa y
  // ya no se puede inyectar codigo (antes: alerta js/code-injection).
  const username = String(req.body.username ?? '');
  const template = `
doctype
html
head
    title= 'Hello world'
body
    form(action='/' method='post')
        input#username.form-control(type='text' name='username' value=username)
        button.btn.btn-primary(type='submit') Submit
    p Hello #{username}`;

  const html = pug.render(template, { username });

  res.send(html);
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
