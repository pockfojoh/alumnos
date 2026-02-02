import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function Index({ inscripciones }: { inscripciones: any }) {

    const handleDelete = (id: number) => {
        if (confirm('¿Estás seguro de eliminar esta inscripción?')) {
            router.delete(`/inscripciones/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Inscripciones', href: '/inscripciones' }]}>
            <Head title="Inscripciones" />
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Listado de Inscripciones</h1>
                    <Link
                        href="/inscripciones/create"
                        className="bg-neutral-900 text-white px-4 py-2 rounded-md hover:bg-neutral-800 border border-neutral-700"
                    >
                        Nueva Inscripción
                    </Link>
                </div>

                <div className="bg-[#18181b] rounded-lg shadow overflow-hidden border border-neutral-800 text-neutral-200">
                    <table className="w-full text-left">
                        <thead className="bg-neutral-900 border-b border-neutral-800">
                            <tr>
                                <th className="p-4 font-medium text-neutral-400">Alumno</th>
                                <th className="p-4 font-medium text-neutral-400">Materia</th>
                                <th className="p-4 font-medium text-neutral-400">Periodo</th>
                                <th className="p-4 font-medium text-neutral-400">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {inscripciones.data.map((inscripcion: any) => (
                                <tr key={inscripcion.id} className="border-b border-neutral-800 last:border-0 hover:bg-neutral-800/50 transition-colors">
                                    <td className="p-4 text-white">{inscripcion.alumno?.nombre} {inscripcion.alumno?.apellido}</td>
                                    <td className="p-4 text-neutral-400">{inscripcion.materia?.nombre}</td>
                                    <td className="p-4 text-neutral-400">{inscripcion.periodo}</td>
                                    <td className="p-4 flex gap-2">
                                        <Link
                                            href={`/inscripciones/${inscripcion.id}/edit`}
                                            className="text-blue-400 hover:text-blue-300 hover:underline"
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(inscripcion.id)}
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
                        {inscripciones.links.map((link: any, key: number) => (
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
