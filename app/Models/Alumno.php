<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Factories\HasFactory;

class Alumno extends Model
{
    use HasFactory;
    protected $guarded = [];

    public function carrera()
    {
        return $this->belongsTo(Carrera::class);
    }

    public function inscripcions()
    {
        return $this->hasMany(Inscripcion::class);
    }

    public function materias()
    {
        return $this->belongsToMany(Materia::class, 'inscripciones')
                    ->withPivot('periodo')
                    ->using(Inscripcion::class);
    }
}
