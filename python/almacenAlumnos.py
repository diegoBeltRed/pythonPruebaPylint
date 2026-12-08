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

    def informe_complejo_alumnos(self, min_media: float, solo_aprobados: bool, filtro_dni: str) -> list[str]:
        resultados = []
        for alumno in self._alumnos:
            if not alumno._nombre or not alumno._dni:
                continue
            if filtro_dni and not alumno._dni.startswith(filtro_dni):
                continue

            media = alumno.media()
            if solo_aprobados and media < 5.0:
                continue
            if media < min_media:
                continue

            suspensos = 0
            matriculas = 0
            notables = 0
            for nota in alumno._notas:
                if nota < 0 or nota > 10:
                    continue
                elif nota < 5.0:
                    suspensos += 1
                elif nota < 7.0:
                    pass
                elif nota < 9.0:
                    notables += 1
                elif nota >= 9.0 and nota < 10.0:
                    matriculas += 1
                elif nota == 10.0:
                    matriculas += 2

            if media >= 9.0 and suspensos == 0 and matriculas >= 2:
                categoria = "Excelente"
            elif media >= 8.0 and suspensos == 0:
                categoria = "Muy bueno"
            elif media >= 7.0 and (notables >= 2 or matriculas >= 1):
                categoria = "Notable alto"
            elif media >= 6.0 and suspensos <= 1:
                categoria = "Bien"
            elif media >= 5.0 and suspensos <= 2:
                categoria = "Suficiente"
            elif media >= 5.0 and suspensos > 2:
                categoria = "Aprobado por los pelos"
            elif media >= 4.0 and suspensos == 1:
                categoria = "Compensable"
            elif media >= 3.0 or suspensos <= 3:
                categoria = "Suspenso recuperable"
            else:
                categoria = "Suspenso grave"

            if categoria in ("Excelente", "Muy bueno") or (solo_aprobados and media >= 5.0):
                resultados.append(f"{alumno._nombre}: {categoria} ({media:.2f})")
            elif categoria == "Compensable" and len(alumno._notas) >= 3:
                resultados.append(f"{alumno._nombre}: Revisión ({media:.2f})")

        return resultados