<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCalificacionRequest;
use App\Http\Requests\UpdateCalificacionRequest;
use App\Models\Calificacion;
use App\Models\Inscripcion;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CalificacionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $calificaciones = Calificacion::with(['inscripcion.alumno', 'inscripcion.materia'])->orderBy('id', 'desc')->paginate(10);
        return Inertia::render('calificaciones/index', [
            'calificaciones' => $calificaciones
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('calificaciones/create', [
            'inscripciones' => Inscripcion::with(['alumno', 'materia'])->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCalificacionRequest $request)
    {
        Calificacion::create($request->validated());
        return redirect('/calificaciones');
    }

    /**
     * Display the specified resource.
     */
    public function show(Calificacion $calificacion)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Calificacion $calificacion)
    {
        return Inertia::render('calificaciones/edit', [
            'calificacion' => $calificacion,
            'inscripciones' => Inscripcion::with(['alumno', 'materia'])->get(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCalificacionRequest $request, Calificacion $calificacion)
    {
        $calificacion->update($request->validated());
        return redirect('/calificaciones');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Calificacion $calificacion)
    {
        $calificacion->delete();
        return redirect('/calificaciones');
    }
}
