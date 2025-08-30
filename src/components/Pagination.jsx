export default function Pagination({ page, totalResults, onPageChange }) {
  const total = Math.ceil((Number(totalResults) || 0) / 10);
  if (!total || total <= 1) return null;

  const prevDisabled = page <= 1;
  const nextDisabled = page >= total;

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center", marginTop: 16 }}>
      <button disabled={prevDisabled} onClick={() => onPageChange(page - 1)}>Anterior</button>
      <span>Página {page} de {total}</span>
      <button disabled={nextDisabled} onClick={() => onPageChange(page + 1)}>Próxima</button>
    </div>
  );
}