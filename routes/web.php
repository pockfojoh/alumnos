<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('dashboard', [App\Http\Controllers\DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::resource('alumnos', App\Http\Controllers\AlumnoController::class)
    ->middleware(['auth', 'verified']);

Route::resource('carreras', App\Http\Controllers\CarreraController::class)
    ->middleware(['auth', 'verified']);

Route::resource('materias', App\Http\Controllers\MateriaController::class)
    ->middleware(['auth', 'verified']);

Route::resource('profesores', App\Http\Controllers\ProfesorController::class)
    ->parameters(['profesores' => 'profesor'])
    ->middleware(['auth', 'verified']);

Route::resource('inscripciones', App\Http\Controllers\InscripcionController::class)
    ->parameters(['inscripciones' => 'inscripcion'])
    ->middleware(['auth', 'verified']);

Route::resource('calificaciones', App\Http\Controllers\CalificacionController::class)
    ->parameters(['calificaciones' => 'calificacion'])
    ->middleware(['auth', 'verified']);

require __DIR__.'/settings.php';
