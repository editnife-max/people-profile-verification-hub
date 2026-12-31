/** Visual treatment only: stored workflow statuses remain unchanged. */
export function StatusBadge({ status }: { status: string }) {
  const tone = /failed|rejected|absent|re-recording|additional training/i.test(status)
    ? 'danger'
    : /completed|approved|confirmed|returned|present|^active$/i.test(status)
      ? 'success'
      : /inactive|archived|cancelled|canceled/i.test(status)
        ? 'inactive'
        : /in progress|recording|processing|training|sent/i.test(status)
          ? 'processing'
          : /pending|waiting|scheduled|not started|ready/i.test(status)
            ? 'warning'
            : 'information';
  return <span className={`badge ${tone}`}>{status}</span>;
}