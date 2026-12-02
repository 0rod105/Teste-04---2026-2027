//ficheiro de script

const form = document.getElementById('formContacto');

form.addEventListener('submit', function (event) {
  if (!form.checkValidity()) {
    event.preventDefault();
  }
  form.classList.add('was-validated');
});

document.getElementById('btnCancelar').addEventListener('click', function () {
  form.reset();
  form.classList.remove('was-validated');
});