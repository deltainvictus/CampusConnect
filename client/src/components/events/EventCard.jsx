
import React from 'react'
import { Clock, MapPin, Users } from 'lucide-react'

const EventCard = ({ event }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition">

      {/* Event Image */}
      <div className="relative h-52">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />

        {/* Date Badge */}
        <div className="absolute top-3 left-3 bg-white rounded-lg px-3 py-2 text-center shadow-sm">
          <p className="text-xs font-semibold text-blue-700">
            {event.month}
          </p>
          <p className="text-xl font-bold text-gray-900">
            {event.day}
          </p>
        </div>

        {/* Category Badge */}
        <span className="absolute top-3 right-3 bg-white/90 text-blue-800 text-xs font-semibold px-3 py-1.5 rounded-full">
          {event.category}
        </span>
      </div>

      {/* Event Information */}
      <div className="p-5">

        <h3 className="text-xl font-bold text-gray-900 mb-3">
          {event.title}
        </h3>

        <div className="space-y-2 text-sm text-gray-600">

          <p className="flex items-center gap-2">
            <Clock size={16} className="text-blue-700" />
            {event.time}
          </p>

          <p className="flex items-center gap-2">
            <MapPin size={16} className="text-blue-700" />
            {event.location}
          </p>

          <p className="flex items-center gap-2">
            <Users size={16} className="text-blue-700" />
            {event.organizer}
          </p>

        </div>

        {/* Event Actions */}
        <div className="flex gap-3 mt-5">

          <button className="flex-1 bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-lg font-semibold text-sm transition">
            RSVP
          </button>

          <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-lg font-semibold text-sm transition">
            Interested
          </button>

        </div>

      </div>
    </div>
  )
}

export default EventCard
