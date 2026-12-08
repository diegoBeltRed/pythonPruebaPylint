import alumno as al

class almacenAlumnos:

    def __init__ (self, alumnos: list[al.alumno]):
        self._alumnos = alumnos

    def insertarAlumno(self, alumno: al.alumno) -> None:
        self._alumnos.append(alumno)

    def getAlumno(self, nombre: str) -> al.alumno:
        for alumno in self._alumnos:
            if alumno._nombre == nombre: return alumno

    def __str__(self) -> str: 
        retorno = f""
        for alumno in self._alumnos:
            retorno += f" {alumno}\n"
        return retorno