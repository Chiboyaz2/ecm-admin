import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const dateObject = typeof date === 'string' ? new Date(date) : date;
  return format(dateObject, 'MMM dd, yyyy');
}

export function formatDateTime(date: Date | string): string {
  const dateObject = typeof date === 'string' ? new Date(date) : date;
  return format(dateObject, 'MMM dd, yyyy HH:mm');
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function getOrderStatusColor(status: string): string {
  switch (status) {
    case 'pending':
      return 'text-amber-500 bg-amber-50 border-amber-200';
    case 'processing':
      return 'text-blue-500 bg-blue-50 border-blue-200';
    case 'shipped':
      return 'text-purple-500 bg-purple-50 border-purple-200';
    case 'delivered':
      return 'text-green-500 bg-green-50 border-green-200';
    case 'cancelled':
      return 'text-red-500 bg-red-50 border-red-200';
    default:
      return 'text-gray-500 bg-gray-50 border-gray-200';
  }
}

export function getInventoryStatusColor(count: number): string {
  if (count === 0) {
    return 'text-red-500 bg-red-50';
  } else if (count < 10) {
    return 'text-amber-500 bg-amber-50';
  } else {
    return 'text-green-500 bg-green-50';
  }
}

export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

export function getRelativeTimeString(date: Date | string): string {
  const dateObject = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObject.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'just now';
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  }
  
  return formatDate(dateObject);
}