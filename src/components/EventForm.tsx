"use client";

import { useState, useEffect, useCallback } from "react";
import { useEventActions } from "@/hooks/useEventActions";
import { Event, EventType } from "@/types/event.types";
import { EVENT_CATEGORIES, STORAGE_KEYS } from "@/constants/events";
import { formatDateForInput } from "@/utils/date";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface EventFormProps {
  onClose: () => void;
  eventToEdit?: Event;
}

export default function EventForm({ onClose, eventToEdit }: EventFormProps) {
  const { createEvent, editEvent } = useEventActions();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    eventType: "Online" as EventType,
    location: "",
    eventLink: "",
    startDateTime: "",
    endDateTime: "",
    category: "Technology",
    organizer: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getOrganizerName = useCallback(() => {
    try {
      const storedUser = localStorage.getItem(STORAGE_KEYS.USER_DATA);
      if (!storedUser) return "Anonymous";

      const user = JSON.parse(storedUser);
      return user.name || user.email || "Anonymous";
    } catch {
      return "Anonymous";
    }
  }, []);

  useEffect(() => {
    if (eventToEdit) {
      setFormData({
        title: eventToEdit.title,
        description: eventToEdit.description,
        eventType: eventToEdit.eventType,
        location: eventToEdit.location || "",
        eventLink: eventToEdit.eventLink || "",
        startDateTime: formatDateForInput(new Date(eventToEdit.startDateTime)),
        endDateTime: formatDateForInput(new Date(eventToEdit.endDateTime)),
        category: eventToEdit.category,
        organizer: eventToEdit.organizer,
      });
    } else {
      setFormData((prev) => ({ ...prev, organizer: getOrganizerName() }));
    }
  }, [eventToEdit, getOrganizerName]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (formData.eventType === "In-Person" && !formData.location.trim()) {
      newErrors.location = "Location is required for in-person events";
    }

    if (formData.eventType === "Online" && !formData.eventLink.trim()) {
      newErrors.eventLink = "Event link is required for online events";
    }

    if (!formData.startDateTime) {
      newErrors.startDateTime = "Start date and time is required";
    }

    if (!formData.endDateTime) {
      newErrors.endDateTime = "End date and time is required";
    }

    if (formData.startDateTime && formData.endDateTime) {
      const startDate = new Date(formData.startDateTime);
      const endDate = new Date(formData.endDateTime);

      if (endDate <= startDate) {
        newErrors.endDateTime = "End time must be after start time";
      }
    }

    if (!formData.category) {
      newErrors.category = "Category is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!validateForm()) return;

      setIsSubmitting(true);

      const eventData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        eventType: formData.eventType,
        location:
          formData.eventType === "In-Person"
            ? formData.location.trim()
            : undefined,
        eventLink:
          formData.eventType === "Online"
            ? formData.eventLink.trim()
            : undefined,
        startDateTime: new Date(formData.startDateTime).toISOString(),
        endDateTime: new Date(formData.endDateTime).toISOString(),
        category: formData.category,
        organizer: formData.organizer,
      };

      const result = eventToEdit
        ? await editEvent(eventToEdit.id, eventData)
        : await createEvent(eventData);

      if (result.success) {
        onClose();
      } else {
        setErrors({ form: result.error || "An unexpected error occurred" });
      }

      setIsSubmitting(false);
    },
    [formData, eventToEdit, createEvent, editEvent, onClose, validateForm]
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.form && (
        <div className="bg-red-900 border border-red-600 text-red-300 px-4 py-3 rounded">
          {errors.form}
        </div>
      )}

      <Input
        id="title"
        name="title"
        label="Title *"
        type="text"
        value={formData.title}
        onChange={(e) => handleInputChange("title", e.target.value)}
        error={errors.title}
        placeholder="Enter event title"
      />

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-white mb-1"
        >
          Description *
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          className={`w-full p-2 border border-white bg-transparent text-white rounded-md focus:ring-2 focus:ring-white focus:border-transparent placeholder-gray-400 ${
            errors.description ? "border-red-500" : ""
          }`}
          rows={3}
          placeholder="Enter event description"
        />
        {errors.description && (
          <p className="text-red-400 text-sm mt-1">{errors.description}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="eventType"
          className="block text-sm font-medium text-white mb-1"
        >
          Event Type *
        </label>
        <select
          id="eventType"
          value={formData.eventType}
          onChange={(e) => handleInputChange("eventType", e.target.value)}
          className="w-full p-2 border border-white bg-transparent text-white rounded-md focus:ring-2 focus:ring-white focus:border-transparent"
        >
          <option value="Online" className="bg-gray-800 text-white">
            Online
          </option>
          <option value="In-Person" className="bg-gray-800 text-white">
            In-Person
          </option>
        </select>
      </div>

      {formData.eventType === "In-Person" && (
        <Input
          id="location"
          name="location"
          label="Location *"
          type="text"
          value={formData.location}
          onChange={(e) => handleInputChange("location", e.target.value)}
          error={errors.location}
          placeholder="Enter event location"
        />
      )}

      {formData.eventType === "Online" && (
        <Input
          id="eventLink"
          name="eventLink"
          label="Event Link *"
          type="url"
          value={formData.eventLink}
          onChange={(e) => handleInputChange("eventLink", e.target.value)}
          error={errors.eventLink}
          placeholder="https://example.com/meeting"
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="startDateTime"
            className="block text-sm font-medium text-white mb-1"
          >
            Start Date & Time *
          </label>
          <input
            id="startDateTime"
            type="datetime-local"
            value={formData.startDateTime}
            onChange={(e) => handleInputChange("startDateTime", e.target.value)}
            className={`w-full p-2 border border-white bg-transparent text-white rounded-md focus:ring-2 focus:ring-white focus:border-transparent ${
              errors.startDateTime ? "border-red-500" : ""
            }`}
          />
          {errors.startDateTime && (
            <p className="text-red-400 text-sm mt-1">{errors.startDateTime}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="endDateTime"
            className="block text-sm font-medium text-white mb-1"
          >
            End Date & Time *
          </label>
          <input
            id="endDateTime"
            type="datetime-local"
            value={formData.endDateTime}
            onChange={(e) => handleInputChange("endDateTime", e.target.value)}
            className={`w-full p-2 border border-white bg-transparent text-white rounded-md focus:ring-2 focus:ring-white focus:border-transparent ${
              errors.endDateTime ? "border-red-500" : ""
            }`}
          />
          {errors.endDateTime && (
            <p className="text-red-400 text-sm mt-1">{errors.endDateTime}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="category"
          className="block text-sm font-medium text-white mb-1"
        >
          Category *
        </label>
        <select
          id="category"
          value={formData.category}
          onChange={(e) => handleInputChange("category", e.target.value)}
          className="w-full p-2 border border-white bg-transparent text-white rounded-md focus:ring-2 focus:ring-white focus:border-transparent"
        >
          {EVENT_CATEGORIES.map((category) => (
            <option
              key={category}
              value={category}
              className="bg-gray-800 text-white"
            >
              {category}
            </option>
          ))}
        </select>
      </div>

      <Input
        id="organizer"
        name="organizer"
        label="Organizer"
        type="text"
        value={formData.organizer}
        onChange={(e) => handleInputChange("organizer", e.target.value)}
        placeholder="Organizer name"
        disabled
      />

      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          onClick={onClose}
          className="bg-gray-500 hover:bg-gray-600"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-500 hover:bg-blue-600"
        >
          {isSubmitting
            ? "Saving..."
            : eventToEdit
            ? "Update Event"
            : "Create Event"}
        </Button>
      </div>
    </form>
  );
}
