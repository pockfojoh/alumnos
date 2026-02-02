<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Profesor>
 */
class ProfesorFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $faker = \Faker\Factory::create('es_ES');
        return [
            'nombre' => $faker->firstName,
            'apellido' => $faker->lastName,
            'especialidad' => $faker->randomElement([
                'Matemáticas', 'Historia', 'Física', 'Química', 'Literatura',
                'Inglés', 'Programación', 'Biología', 'Filosofía', 'Arte',
                'Educación Física', 'Economía', 'Psicología', 'Sociología'
            ]),
        ];
    }
}
