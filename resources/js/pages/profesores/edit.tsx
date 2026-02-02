import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function Edit({ profesor }: { profesor: any }) {
    const { data, setData, put, processing, errors } = useForm({
        nombre: profesor.nombre,
        apellido: profesor.apellido,
        especialidad: profesor.especialidad,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/profesores/${profesor.id}`);
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Profesores', href: '/profesores' },
            { title: 'Editar', href: '#' }
        ]}>
            <Head title="Editar Profesor" />
            <div className="p-6 max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">Editar Profesor</h1>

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
                        <label className="block text-sm font-medium mb-1 text-neutral-400">Especialidad</label>
                        <input
                            type="text"
                            value={data.especialidad}
                            onChange={(e) => setData('especialidad', e.target.value)}
                            className="w-full border border-neutral-700 rounded p-2 text-white bg-neutral-900 focus:ring-1 focus:ring-neutral-500"
                        />
                        {errors.especialidad && <div className="text-red-500 text-sm">{errors.especialidad}</div>}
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
                            Actualizar Profesor
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
