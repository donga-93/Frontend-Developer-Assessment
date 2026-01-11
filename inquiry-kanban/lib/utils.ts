import { format, formatDistanceToNow } from 'date-fns';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('de-CH', {
    style: 'currency',
    currency: 'CHF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return format(new Date(dateString), 'dd.MM.yyyy');
}

export function formatRelativeDate(dateString: string): string {
  return formatDistanceToNow(new Date(dateString), { addSuffix: true });
}

export function getPhaseLabel(phase: string): string {
  const labels: Record<string, string> = {
    new: 'New',
    sent_to_hotels: 'Sent to Hotels',
    offers_received: 'Offers Received',
    completed: 'Completed',
  };
  return labels[phase] || phase;
}

export function getPhaseColor(phase: string): string {
  const colors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-800',
    sent_to_hotels: 'bg-yellow-100 text-yellow-800',
    offers_received: 'bg-purple-100 text-purple-800',
    completed: 'bg-green-100 text-green-800',
  };
  return colors[phase] || 'bg-gray-100 text-gray-800';
}