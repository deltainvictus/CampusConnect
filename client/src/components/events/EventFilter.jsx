import React from 'react'

const categories = [
  'All Events',
  'Academic',
  'Social',
  'Career',
  'Sports',
  'Arts & Culture',
]

const EventFilter = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap items-center gap-3 bg-white p-4 rounded-xl border border-gray-100">

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition cursor-pointer
            ${
              activeCategory === category
                ? 'bg-blue-700 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
        >
          {category}
        </button>
      ))}

    </div>
  )
}

export default EventFilter