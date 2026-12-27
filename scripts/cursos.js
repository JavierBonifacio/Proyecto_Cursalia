document.addEventListener('DOMContentLoaded', function() {
  fetch('cursos.php')
      .then(response => response.json())
      .then(data => {
          console.log(data);
          mostrarCursos(data);
      })
      .catch(error => console.error('Error fetching data:', error));
});

const imagenesCursos = [
  "img/php.png",
  "img/js.png",
  "img/photoshop.png",
  "img/biologia.png",
  "img/pintar.png",
  "img/ingles.png",
  // Continuar con las rutas de las imágenes para los otros cursos
];
let indiceCursos = 0;

function mostrarCursos(categorias) {
  const contenedor = document.getElementById('contenedor-cursos');

  categorias.forEach((categoria) => {
      const categoriaDiv = document.createElement('div');
      categoriaDiv.className = 'categoria';
      const categoriaTitulo = document.createElement('h2');
      categoriaTitulo.textContent = categoria.nombre;
      categoriaDiv.appendChild(categoriaTitulo);

      const cursosDiv = document.createElement('div');
      cursosDiv.className = 'cursos';

      categoria.cursos.forEach((curso) => {
          const cursoDiv = document.createElement('div');
          cursoDiv.className = 'curso';

          const enlaceCurso = document.createElement('a');
          enlaceCurso.href = `leccionCurso.html?id=${curso.id}`;
          enlaceCurso.style.textDecoration = 'none';
          enlaceCurso.style.color = 'inherit';

          const nombreCurso = document.createElement('h3');
          nombreCurso.textContent = curso.nombre;
          cursoDiv.appendChild(nombreCurso);

          const descripcionCurso = document.createElement('p');
          descripcionCurso.textContent = curso.descripcion;
          cursoDiv.appendChild(descripcionCurso);

          const instructorCurso = document.createElement('p');
          instructorCurso.textContent = `Instructor: ${curso.instructor}`;
          cursoDiv.appendChild(instructorCurso);

          const imagenCurso = document.createElement('img');
          imagenCurso.src = imagenesCursos[indiceCursos % imagenesCursos.length];
          cursoDiv.appendChild(imagenCurso);

          enlaceCurso.appendChild(cursoDiv);
          cursosDiv.appendChild(enlaceCurso);
          indiceCursos++;
      });

      categoriaDiv.appendChild(cursosDiv);
      contenedor.appendChild(categoriaDiv);
  });
}
