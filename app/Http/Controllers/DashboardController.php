<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Alumno;
use App\Models\Carrera;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Alumnos de una carrera específica
        $carreraEjemplo = Carrera::with('alumnos')->first();
        $alumnosPorCarrera = $carreraEjemplo ? $carreraEjemplo->alumnos : [];

        // 2. Proyección de nombres y matrículas
        $nombresMatriculas = Alumno::select('id', 'nombre', 'apellido', 'matricula')->limit(10)->get();

        // 3. Alumno - Carrera
        $alumnoCarrera = Alumno::with('carrera')->limit(10)->get()
            ->map(fn($a) => [
                'alumno' => $a->nombre . ' ' . $a->apellido,
                'carrera' => $a->carrera->nombre ?? 'Sin carrera'
            ]);

        // 4. Materias inscritas por alumno (Random one)
        $alumnoEjemplo = Alumno::with(['materias', 'inscripcions.materia', 'inscripcions.calificacion'])->first();
        $materiasAlumno = $alumnoEjemplo ? $alumnoEjemplo->materias : [];

        // 5. Calificaciones por alumno (Already loaded above via inscripcions)
        $calificacionesAlumno = $alumnoEjemplo ? $alumnoEjemplo->inscripcions : [];

        // 6. Promedio general por alumno
        $promedios = DB::table('alumnos')
            ->join('inscripciones', 'alumnos.id', '=', 'inscripciones.alumno_id')
            ->join('calificaciones', 'inscripciones.id', '=', 'calificaciones.inscripcion_id')
            ->select('alumnos.nombre', 'alumnos.apellido', DB::raw('AVG(calificaciones.calificacion) as promedio'))
            ->groupBy('alumnos.id', 'alumnos.nombre', 'alumnos.apellido')
            ->get();

        // 7. Alumnos con promedio mayor a 8
        $mejoresAlumnos = $promedios->filter(fn($p) => $p->promedio > 8.0)->values();

        return Inertia::render('dashboard', [
            'reports' => [
                'carreraEjemplo' => $carreraEjemplo,
                'alumnosPorCarrera' => $alumnosPorCarrera,
                'nombresMatriculas' => $nombresMatriculas,
                'alumnoCarrera' => $alumnoCarrera,
                'alumnoEjemplo' => $alumnoEjemplo,
                'materiasAlumno' => $materiasAlumno,
                'calificacionesAlumno' => $calificacionesAlumno,
                'promedios' => $promedios,
                'mejoresAlumnos' => $mejoresAlumnos
            ]
        ]);
    }
}
