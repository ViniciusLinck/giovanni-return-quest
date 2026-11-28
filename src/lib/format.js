/**
 * Duração de dungeon em minutos no formato do guia ("55 min", "1h 15 min").
 * Exemplo: formatMinutes(75) === '1h 15 min'.
 */
export function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (rest === 0) return `${hours}h`;
  return `${hours}h ${rest} min`;
}
