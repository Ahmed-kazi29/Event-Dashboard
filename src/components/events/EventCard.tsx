import { memo } from "react";
import { Event } from "@/types/event.types";
import { formatDateTime } from "@/utils/date";

interface EventCardProps {
  event: Event;
  onEdit: (event: Event) => void;
  onDelete: (id: number) => void;
}

const EventCard = memo(({ event, onEdit, onDelete }: EventCardProps) => {
  const eventTypeStyles = {
    Online: "bg-green-900/30 text-green-300 border-green-500",
    "In-Person": "bg-blue-900/30 text-blue-300 border-blue-500",
  };

  return (
    <article className="border border-white p-6 rounded-2xl shadow-md shadow-gray-500 hover:shadow-lg hover:shadow-gray-400 transition-all duration-300">
      <header className="flex justify-between items-start mb-4">
        <h3 className="font-bold text-xl text-white">{event.title}</h3>
        <span
          className={`px-3 py-1 text-sm rounded-full border ${
            eventTypeStyles[event.eventType]
          }`}
        >
          {event.eventType}
        </span>
      </header>

      <p className="text-gray-300 mb-4">{event.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-300 mb-4">
        <div>
          <strong className="text-white">Category:</strong> {event.category}
        </div>
        <div>
          <strong className="text-white">Organizer:</strong> {event.organizer}
        </div>
        <div>
          <strong className="text-white">Start:</strong>{" "}
          {formatDateTime(event.startDateTime)}
        </div>
        <div>
          <strong className="text-white">End:</strong>{" "}
          {formatDateTime(event.endDateTime)}
        </div>

        {event.location && (
          <div>
            <strong className="text-white">Location:</strong> {event.location}
          </div>
        )}

        {event.eventLink && (
          <div>
            <strong className="text-white">Link:</strong>
            <a
              href={event.eventLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 ml-1 underline"
            >
              Join Event
            </a>
          </div>
        )}
      </div>

      <footer className="flex flex-wrap gap-3 pt-4 border-t border-gray-700">
        <button
          onClick={() => onEdit(event)}
          className="bg-yellow-600 hover:bg-yellow-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(event.id)}
          className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Delete
        </button>
      </footer>
    </article>
  );
});

EventCard.displayName = "EventCard";

export default EventCard;
