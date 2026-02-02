import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function Edit({ calificacion, inscripciones }: { calificacion: any, inscripciones: any[] }) {
    const { data, setData, put, processing, errors } = useForm({
        inscripcion_id: calificacion.inscripcion_id,
        calificacion: calificacion.calificacion,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/calificaciones/${calificacion.id}`);
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Calificaciones', href: '/calificaciones' },
            { title: 'Editar', href: '#' }
        ]}>
            <Head title="Editar Calificación" />
            <div className="p-6 max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">Editar Calificación</h1>

                <form onSubmit={submit} className="bg-[#18181b] p-6 rounded-lg shadow border border-neutral-800 space-y-4 text-neutral-200">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Inscripción (Alumno - Materia)</label>
                        <select
                            value={data.inscripcion_id}
                            onChange={(e) => setData('inscripcion_id', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        >
                            <option value="">Seleccione una inscripción</option>
                            {inscripciones.map((inscripcion) => (
                                <option key={inscripcion.id} value={inscripcion.id}>
                                    {inscripcion.alumno?.nombre} {inscripcion.alumno?.apellido} - {inscripcion.materia?.nombre}
                                </option>
                            ))}
                        </select>
                        {errors.inscripcion_id && <div className="text-red-500 text-sm">{errors.inscripcion_id}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Calificación (0-100)</label>
                        <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.01"
                            value={data.calificacion}
                            onChange={(e) => setData('calificacion', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        />
                        {errors.calificacion && <div className="text-red-500 text-sm">{errors.calificacion}</div>}
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="bg-neutral-800 text-neutral-300 px-4 py-2 rounded hover:bg-neutral-700 border border-neutral-700"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-white text-black px-4 py-2 rounded hover:bg-neutral-200 disabled:opacity-50 font-medium"
                        >
                            Actualizar Calificación
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
