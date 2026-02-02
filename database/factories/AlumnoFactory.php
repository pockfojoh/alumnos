<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Alumno>
 */
class AlumnoFactory extends Factory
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
            'matricula' => $faker->unique()->numerify('##########'),
            'fecha_nacimiento' => $faker->dateTimeBetween('-30 years', '-18 years')->format('Y-m-d'),
            'carrera_id' => \App\Models\Carrera::factory(),
        ];
    }
}
