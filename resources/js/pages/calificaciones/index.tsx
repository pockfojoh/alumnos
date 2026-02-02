import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function Index({ calificaciones }: { calificaciones: any }) {

    const handleDelete = (id: number) => {
        if (confirm('¿Estás seguro de eliminar esta calificación?')) {
            router.delete(`/calificaciones/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Calificaciones', href: '/calificaciones' }]}>
            <Head title="Calificaciones" />
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Listado de Calificaciones</h1>
                    <Link
                        href="/calificaciones/create"
                        className="bg-neutral-900 text-white px-4 py-2 rounded-md hover:bg-neutral-800 border border-neutral-700"
                    >
                        Nueva Calificación
                    </Link>
                </div>

                <div className="bg-[#18181b] rounded-lg shadow overflow-hidden border border-neutral-800 text-neutral-200">
                    <table className="w-full text-left">
                        <thead className="bg-neutral-900 border-b border-neutral-800">
                            <tr>
                                <th className="p-4 font-medium text-neutral-400">Alumno</th>
                                <th className="p-4 font-medium text-neutral-400">Materia</th>
                                <th className="p-4 font-medium text-neutral-400">Calificación</th>
                                <th className="p-4 font-medium text-neutral-400">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {calificaciones.data.map((calificacion: any) => (
                                <tr key={calificacion.id} className="border-b border-neutral-800 last:border-0 hover:bg-neutral-800/50 transition-colors">
                                    <td className="p-4 text-white">
                                        {calificacion.inscripcion?.alumno?.nombre} {calificacion.inscripcion?.alumno?.apellido}
                                    </td>
                                    <td className="p-4 text-neutral-400">{calificacion.inscripcion?.materia?.nombre}</td>
                                    <td className="p-4 text-neutral-400">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${parseFloat(calificacion.calificacion) >= 70
                                                ? 'bg-green-900 text-green-200'
                                                : 'bg-red-900 text-red-200'
                                            }`}>
                                            {calificacion.calificacion}
                                        </span>
                                    </td>
                                    <td className="p-4 flex gap-2">
                                        <Link
                                            href={`/calificaciones/${calificacion.id}/edit`}
                                            className="text-blue-400 hover:text-blue-300 hover:underline"
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(calificacion.id)}
                                            className="text-red-400 hover:text-red-300 hover:underline"
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-6 flex justify-center">
                    <div className="flex gap-1">
                        {calificaciones.links.map((link: any, key: number) => (
                            link.url ? (
                                <Link
                                    key={key}
                                    href={link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-4 py-2 border rounded-md text-sm transition-colors ${link.active
                                        ? 'bg-neutral-100 text-black border-neutral-100'
                                        : 'bg-neutral-900 text-neutral-400 border-neutral-700 hover:bg-neutral-800 hover:text-white'
                                        }`}
                                />
                            ) : (
                                <span
                                    key={key}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className="px-4 py-2 border rounded-md text-sm bg-neutral-900 text-neutral-600 border-neutral-800 cursor-not-allowed"
                                />
                            )
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
