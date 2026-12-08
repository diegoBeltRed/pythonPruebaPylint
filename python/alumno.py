class alumno:

    #Clase alumno de prueba 
    def __init__(self, nombre: str, dni: str, notas: list[float]):
        self._nombre = nombre
        self._dni = dni 
        self._notas = notas

    def agregarNota (self, nota: float) -> None:
        if 0 <= nota <= 10:
            self._notas.append(nota)

    def media(self) -> float:
        media = 0
        for nota in self._notas:
            media += nota
        return media/len(self._notas)

    def aprobado(self) -> bool:
        return self.media() >= 5

    def __str__(self) -> str:
        estado = "Aprobado" if self.aprobado() else "Suspenso"
        return f"{self._nombre} (DNI: {self._dni}) - Media: {self.media():.2f} [{estado}]"