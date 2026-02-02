-- 1. Seleccionar alumnos de una carrera específica (Ejemplo: Carrera con ID 1)
SELECT * FROM alumnos WHERE carrera_id = 1;

-- 2. Proyección de nombres y matrículas
SELECT nombre, apellido, matricula FROM alumnos;

-- 3. Muestre alumno–carrera
SELECT a.nombre, a.apellido, c.nombre as carrera 
FROM alumnos a
JOIN carreras c ON a.carrera_id = c.id;

-- 4. Materias inscritas por alumno (Ejemplo: Alumno con ID 1)
SELECT m.nombre, m.semestre 
FROM materias m
JOIN inscripciones i ON m.id = i.materia_id
WHERE i.alumno_id = 1;

-- 5. Calificaciones por alumno (Ejemplo: Alumno con ID 1)
SELECT m.nombre as materia, c.calificacion
FROM calificaciones c
JOIN inscripciones i ON c.inscripcion_id = i.id
JOIN materias m ON i.materia_id = m.id
WHERE i.alumno_id = 1;

-- 6. Promedio general por alumno
SELECT a.nombre, a.apellido, AVG(c.calificacion) as promedio
FROM alumnos a
JOIN inscripciones i ON a.id = i.alumno_id
JOIN calificaciones c ON i.id = c.inscripcion_id
GROUP BY a.id, a.nombre, a.apellido;

-- 7. Alumnos con promedio mayor a 8
SELECT a.nombre, a.apellido, AVG(c.calificacion) as promedio
FROM alumnos a
JOIN inscripciones i ON a.id = i.alumno_id
JOIN calificaciones c ON i.id = c.inscripcion_id
GROUP BY a.id, a.nombre, a.apellido
HAVING AVG(c.calificacion) > 8.0;
