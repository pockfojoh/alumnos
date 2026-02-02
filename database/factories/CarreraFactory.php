<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Carrera>
 */
class CarreraFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $carreras = [
            'Ingeniería de Sistemas', 'Ingeniería Industrial', 'Administración de Empresas',
            'Derecho', 'Medicina', 'Psicología', 'Contaduría Pública', 'Arquitectura'
        ];
        return [
            'nombre' => $this->faker->randomElement($carreras),
            'duracion' => $this->faker->numberBetween(3, 5),
        ];
    }
}
