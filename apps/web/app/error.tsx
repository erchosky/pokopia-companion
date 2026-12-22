'use client';
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <div className="empty-state">
        <h1>No se han podido cargar los datos</h1>
        <p>
          Si acabas de clonar el proyecto, la base de datos no viene incluida: genérala con{' '}
          <code>npm run data:process</code> o indica su ruta en <code>POKOPIA_DATABASE_PATH</code>.
        </p>
        <button type="button" className="button" onClick={reset}>
          Reintentar
        </button>
      </div>
    </main>
  );
}
