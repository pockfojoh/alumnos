<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        $carreras = \App\Models\Carrera::factory(3)->create();
        $profesores = \App\Models\Profesor::factory(5)->create();
        $materias = \App\Models\Materia::factory(10)->create();

        $alumnos = \App\Models\Alumno::factory(20)->recycle($carreras)->create();

        foreach($alumnos as $alumno) {
            $materias->random(3)->each(function($materia) use ($alumno) {
                $inscripcion = \App\Models\Inscripcion::factory()->create([
                    'alumno_id' => $alumno->id,
                    'materia_id' => $materia->id,
                    'periodo' => '2025-1'
                ]);

                \App\Models\Calificacion::factory()->create([
                    'inscripcion_id' => $inscripcion->id,
                    'calificacion' => rand(60, 100) / 10
                ]);
            });
        }
    }
}
