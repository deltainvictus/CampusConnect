
import React from 'react'

import EventsHeader from '../components/events/EventsHeader'
import EventFilter from '../components/events/EventFilter'
import EventGrid from '../components/events/EventGrid'

import events from '../data/events'

const Events = () => {

  const [activeCategory, setActiveCategory] = React.useState('All Events')

  // Filter events based on selected category
  const filteredEvents =
    activeCategory === 'All Events'
      ? events
      : events.filter((event) => event.category === activeCategory)

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-7xl mx-auto">

        <EventsHeader />

        <div className="mt-8">
          <EventFilter
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>

        <EventGrid events={filteredEvents} />

      </div>
    </main>
  )
}

export default Events
