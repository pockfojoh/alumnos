<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreInscripcionRequest;
use App\Http\Requests\UpdateInscripcionRequest;
use App\Models\Inscripcion;
use App\Models\Alumno;
use App\Models\Materia;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InscripcionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $inscripciones = Inscripcion::with(['alumno', 'materia'])->orderBy('id', 'desc')->paginate(10);
        return Inertia::render('inscripciones/index', [
            'inscripciones' => $inscripciones
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('inscripciones/create', [
            'alumnos' => Alumno::all(),
            'materias' => Materia::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreInscripcionRequest $request)
    {
        Inscripcion::create($request->validated());
        return redirect('/inscripciones');
    }

    /**
     * Display the specified resource.
     */
    public function show(Inscripcion $inscripcion)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Inscripcion $inscripcion)
    {
        return Inertia::render('inscripciones/edit', [
            'inscripcion' => $inscripcion,
            'alumnos' => Alumno::all(),
            'materias' => Materia::all(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateInscripcionRequest $request, Inscripcion $inscripcion)
    {
        $inscripcion->update($request->validated());
        return redirect('/inscripciones');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Inscripcion $inscripcion)
    {
        $inscripcion->delete();
        return redirect('/inscripciones');
    }
}
