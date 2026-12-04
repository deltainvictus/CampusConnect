
import React from 'react'
import EventCard from './EventCard'

const EventGrid = ({ events }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">

      {events.length > 0 ? (
        events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))
      ) : (
        <p className="col-span-full text-center text-gray-500 py-12">
          No events found in this category.
        </p>
      )}

    </div>
  )
}

export default EventGrid
