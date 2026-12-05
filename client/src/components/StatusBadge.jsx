import { Badge } from '@/components/ui/badge';

const LABELS = {
  REQUESTED: 'Requested',
  APPROVED: 'Borrowed',
  REJECTED: 'Rejected',
  RETURNED: 'Returned',
  CONFIRMED: 'Confirmed',
  CANCELLED: 'Cancelled',
};

// Map a lifecycle status to tone. `available` is green, `out` is red,
// `secondary` is neutral, `default` is the primary tint.
const TONE = {
  REQUESTED: 'default',
  APPROVED: 'available',
  CONFIRMED: 'available',
  RETURNED: 'secondary',
  REJECTED: 'out',
  CANCELLED: 'out',
};

export default function StatusBadge({ status }) {
  return <Badge variant={TONE[status] ?? 'secondary'}>{LABELS[status] ?? status}</Badge>;
}
