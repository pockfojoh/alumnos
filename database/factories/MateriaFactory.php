<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Materia>
 */
class MateriaFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $materias = [
            'Matemáticas', 'Historia', 'Programación', 'Base de Datos', 
            'Redes de Computadoras', 'Inglés Técnico', 'Física', 'Química', 
            'Cálculo Diferencial', 'Álgebra Lineal', 'Estadística', 'Contabilidad',
            'Ética Profesional', 'Sistemas Operativos', 'Desarrollo Web'
        ];
        return [
            'nombre' => $this->faker->randomElement($materias),
            'semestre' => $this->faker->numberBetween(1, 9),
        ];
    }
}
