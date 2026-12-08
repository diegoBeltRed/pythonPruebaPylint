import almacenAlumnos as almacen
import alumno as al

a1 = al.alumno("Paco", "50678910J", [10, 7.8, 1])
a2 = al.alumno("Irene", "98701035M", [5, 6.7, 5])


almacen = almacen.almacenAlumnos([a1, a2])

print(almacen)

aux = almacen.getAlumno("Irene")
print(f"{aux}\n")

a3 = al.alumno("Juanjo", "56748910B", [0])

almacen.insertarAlumno(a3)

print(almacen)



