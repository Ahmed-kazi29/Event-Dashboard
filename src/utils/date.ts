export const formatDateTime = (dateString: string): string => {
  return new Date(dateString).toLocaleString();
};

export const formatDateForInput = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

export const isDateInRange = (
  eventDate: string,
  startDate?: string,
  endDate?: string
): boolean => {
  const event = new Date(eventDate);

  if (startDate && event < new Date(startDate)) return false;
  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    if (event > end) return false;
  }

  return true;
};

export const checkTimeOverlap = (
  newStart: string,
  newEnd: string,
  existingEvents: Array<{
    startDateTime: string;
    endDateTime: string;
    id: number;
  }>,
  excludeId?: number
): boolean => {
  const start = new Date(newStart);
  const end = new Date(newEnd);

  return existingEvents.some((event) => {
    if (excludeId && event.id === excludeId) return false;

    const existingStart = new Date(event.startDateTime);
    const existingEnd = new Date(event.endDateTime);

    return (
      (start >= existingStart && start < existingEnd) ||
      (end > existingStart && end <= existingEnd) ||
      (start <= existingStart && end >= existingEnd)
    );
  });
};
