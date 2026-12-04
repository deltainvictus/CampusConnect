import React from 'react'

const EventsHeader = () => {
  return (
    <section className="flex items-center justify-between mb-8">

      <div>
        <p className="text-sm text-blue-600 font-medium mb-2">
          CAMPUS CONNECT
        </p>

        <h1 className="text-3xl font-bold text-gray-900">
          Campus Events
        </h1>

        <p className="text-gray-500 mt-2">
          Discover workshops, career fairs, club socials,
          and activities happening across campus.
        </p>
      </div>

      <button className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-lg font-medium transition cursor-pointer">
        + Create Event
      </button>

    </section>
  )
}

export default EventsHeader