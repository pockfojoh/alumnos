<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Factories\HasFactory;

class Calificacion extends Model
{
    use HasFactory;
    protected $table = 'calificaciones';
    protected $guarded = [];

    public function inscripcion()
    {
        return $this->belongsTo(Inscripcion::class);
    }
}
