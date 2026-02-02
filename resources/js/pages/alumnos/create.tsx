import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function Create({ carreras }: { carreras: any[] }) {
    const { data, setData, post, processing, errors } = useForm({
        nombre: '',
        apellido: '',
        matricula: '',
        fecha_nacimiento: '',
        carrera_id: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/alumnos');
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Alumnos', href: '/alumnos' },
            { title: 'Crear', href: '#' }
        ]}>
            <Head title="Crear Alumno" />
            <div className="p-6 max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">Registrar Nuevo Alumno</h1>

                <form onSubmit={submit} className="bg-[#18181b] p-6 rounded-lg shadow border border-neutral-800 space-y-4 text-neutral-200">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Nombre</label>
                        <input
                            type="text"
                            value={data.nombre}
                            onChange={(e) => setData('nombre', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        />
                        {errors.nombre && <div className="text-red-500 text-sm">{errors.nombre}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Apellido</label>
                        <input
                            type="text"
                            value={data.apellido}
                            onChange={(e) => setData('apellido', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        />
                        {errors.apellido && <div className="text-red-500 text-sm">{errors.apellido}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Matrícula</label>
                        <input
                            type="text"
                            value={data.matricula}
                            onChange={(e) => setData('matricula', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        />
                        {errors.matricula && <div className="text-red-500 text-sm">{errors.matricula}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Fecha de Nacimiento</label>
                        <input
                            type="date"
                            value={data.fecha_nacimiento}
                            onChange={(e) => setData('fecha_nacimiento', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500:[color-scheme:dark]"
                        />
                        {errors.fecha_nacimiento && <div className="text-red-500 text-sm">{errors.fecha_nacimiento}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Carrera</label>
                        <select
                            value={data.carrera_id}
                            onChange={(e) => setData('carrera_id', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        >
                            <option value="">Seleccione una carrera</option>
                            {carreras.map((carrera: any) => (
                                <option key={carrera.id} value={carrera.id}>
                                    {carrera.nombre}
                                </option>
                            ))}
                        </select>
                        {errors.carrera_id && <div className="text-red-500 text-sm">{errors.carrera_id}</div>}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-white text-black px-4 py-2 rounded hover:bg-neutral-200 disabled:opacity-50 font-medium"
                    >
                        Guardar Alumno
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}
