import { Head, Link, router } from '@inertiajs/react'; // Added router import
import AppLayout from '@/layouts/app-layout';

export default function Index({ alumnos }: { alumnos: any }) {

    const handleDelete = (id: number) => {
        if (confirm('¿Estás seguro de eliminar este alumno?')) {
            router.delete(`/alumnos/${id}`); // Use router from import
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Alumnos', href: '/alumnos' }]}>
            <Head title="Alumnos" />
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Listado de Alumnos</h1>
                    <Link
                        href="/alumnos/create"
                        className="bg-black text-white px-4 py-2 rounded-md hover:bg-neutral-800"
                    >
                        Nuevo Alumno
                    </Link>
                </div>

                <div className="bg-[#18181b] rounded-lg shadow overflow-hidden border border-neutral-800 text-neutral-200">
                    <table className="w-full text-left">
                        <thead className="bg-neutral-900 border-b border-neutral-800">
                            <tr>
                                <th className="p-4 font-medium text-neutral-400">Nombre</th>
                                <th className="p-4 font-medium text-neutral-400">Matrícula</th>
                                <th className="p-4 font-medium text-neutral-400">Fecha de Nacimiento</th>
                                <th className="p-4 font-medium text-neutral-400">Carrera</th>
                                <th className="p-4 font-medium text-neutral-400">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {alumnos.data.map((alumno: any) => (
                                <tr key={alumno.id} className="border-b border-neutral-800 last:border-0 hover:bg-neutral-800/50 transition-colors">
                                    <td className="p-4 text-white">{alumno.nombre} {alumno.apellido}</td>
                                    <td className="p-4 text-neutral-400">{alumno.matricula}</td>
                                    <td className="p-4 text-neutral-400">{alumno.fecha_nacimiento}</td>
                                    <td className="p-4 text-neutral-400">{alumno.carrera?.nombre || 'N/A'}</td>
                                    <td className="p-4 flex gap-2">
                                        <Link
                                            href={`/alumnos/${alumno.id}/edit`}
                                            className="text-blue-400 hover:text-blue-300 hover:underline"
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(alumno.id)}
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
                        {alumnos.links.map((link: any, key: number) => (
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
