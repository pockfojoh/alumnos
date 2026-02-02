import { Head } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ reports }: { reports: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-6 p-6">
                <h1 className="text-2xl font-bold">Reportes Académicos</h1>

                {/* 1. Alumnos por Carrera */}
                <div className="rounded-lg border p-4 shadow-sm">
                    <h2 className="text-xl font-semibold mb-2">1. Alumnos de {reports?.carreraEjemplo?.nombre || 'Carrera'}</h2>
                    <ul className="list-disc pl-5">
                        {reports?.alumnosPorCarrera?.map((alumno: any) => (
                            <li key={alumno.id}>{alumno.nombre} {alumno.apellido} ({alumno.matricula})</li>
                        ))}
                    </ul>
                </div>

                {/* 2. Proyección */}
                <div className="rounded-lg border p-4 shadow-sm">
                    <h2 className="text-xl font-semibold mb-2">2. Proyección Nombres y Matrículas</h2>
                    <table className="w-full text-left">
                        <thead><tr><th>Nombre</th><th>Matrícula</th></tr></thead>
                        <tbody>
                            {reports?.nombresMatriculas?.map((a: any) => (
                                <tr key={a.id}><td>{a.nombre} {a.apellido}</td><td>{a.matricula}</td></tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* 3. Alumno - Carrera */}
                <div className="rounded-lg border p-4 shadow-sm">
                    <h2 className="text-xl font-semibold mb-2">3. Alumno - Carrera</h2>
                    <ul className="list-disc pl-5">
                        {reports?.alumnoCarrera?.map((item: any, idx: number) => (
                            <li key={idx}>{item.alumno} - {item.carrera}</li>
                        ))}
                    </ul>
                </div>

                {/* 4. Materias de Alumno */}
                <div className="rounded-lg border p-4 shadow-sm">
                    <h2 className="text-xl font-semibold mb-2">4. Materias de {reports?.alumnoEjemplo?.nombre || 'Alumno'}</h2>
                    <ul className="list-disc pl-5">
                        {reports?.materiasAlumno?.map((m: any) => (
                            <li key={m.id}>{m.nombre} (Semestre {m.semestre})</li>
                        ))}
                    </ul>
                </div>

                {/* 5. Calificaciones de Alumno */}
                <div className="rounded-lg border p-4 shadow-sm">
                    <h2 className="text-xl font-semibold mb-2">5. Calificaciones de {reports?.alumnoEjemplo?.nombre || 'Alumno'}</h2>
                    <ul className="list-disc pl-5">
                        {reports?.calificacionesAlumno?.map((ins: any) => (
                            <li key={ins.id}>
                                {ins.materia?.nombre}: {ins.calificacion?.calificacion ?? 'S/C'}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 6. Promedio General */}
                <div className="rounded-lg border p-4 shadow-sm">
                    <h2 className="text-xl font-semibold mb-2">6. Promedio General por Alumno</h2>
                    <table className="w-full text-left">
                        <thead><tr><th>Alumno</th><th>Promedio</th></tr></thead>
                        <tbody>
                            {reports?.promedios?.map((p: any, idx: number) => (
                                <tr key={idx}><td>{p.nombre} {p.apellido}</td><td>{Number(p.promedio).toFixed(2)}</td></tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* 7. Alumnos Promedio > 8 */}
                <div className="rounded-lg border p-4 shadow-sm">
                    <h2 className="text-xl font-semibold mb-2">7. Alumnos con Promedio &gt; 8</h2>
                    <ul className="list-disc pl-5">
                        {reports?.mejoresAlumnos?.map((p: any, idx: number) => (
                            <li key={idx}>{p.nombre} {p.apellido} - Promedio: {Number(p.promedio).toFixed(2)}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </AppLayout>
    );
}
