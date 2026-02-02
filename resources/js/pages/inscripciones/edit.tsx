import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function Edit({ inscripcion, alumnos, materias }: { inscripcion: any, alumnos: any[], materias: any[] }) {
    const { data, setData, put, processing, errors } = useForm({
        alumno_id: inscripcion.alumno_id,
        materia_id: inscripcion.materia_id,
        periodo: inscripcion.periodo,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/inscripciones/${inscripcion.id}`);
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Inscripciones', href: '/inscripciones' },
            { title: 'Editar', href: '#' }
        ]}>
            <Head title="Editar Inscripción" />
            <div className="p-6 max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">Editar Inscripción</h1>

                <form onSubmit={submit} className="bg-[#18181b] p-6 rounded-lg shadow border border-neutral-800 space-y-4 text-neutral-200">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Alumno</label>
                        <select
                            value={data.alumno_id}
                            onChange={(e) => setData('alumno_id', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        >
                            <option value="">Seleccione un alumno</option>
                            {alumnos.map((alumno) => (
                                <option key={alumno.id} value={alumno.id}>
                                    {alumno.nombre} {alumno.apellido} ({alumno.matricula})
                                </option>
                            ))}
                        </select>
                        {errors.alumno_id && <div className="text-red-500 text-sm">{errors.alumno_id}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Materia</label>
                        <select
                            value={data.materia_id}
                            onChange={(e) => setData('materia_id', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        >
                            <option value="">Seleccione una materia</option>
                            {materias.map((materia) => (
                                <option key={materia.id} value={materia.id}>
                                    {materia.nombre}
                                </option>
                            ))}
                        </select>
                        {errors.materia_id && <div className="text-red-500 text-sm">{errors.materia_id}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Periodo</label>
                        <input
                            type="text"
                            value={data.periodo}
                            onChange={(e) => setData('periodo', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        />
                        {errors.periodo && <div className="text-red-500 text-sm">{errors.periodo}</div>}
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
                            Actualizar Inscripción
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
