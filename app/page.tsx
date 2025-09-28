"use client"

import { useState } from "react"

type Meal = {
  idMeal: string
  strMeal: string
  strMealThumb: string
  strSource?: string
}

export default function Home() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Meal[]>([])
  const [loading, setLoading] = useState(false)

  const searchRecipes = async () => {
    if (!query) return
    setLoading(true)
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      )
      const data = await res.json()
      setResults(data.meals || [])
    } catch (err) {
      console.error("Error fetching recipes:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center p-6 bg-gray-50">
      <h1 className="text-4xl font-bold text-blue-600">🍲 Recipe Finder</h1>
      <p className="mt-4 text-gray-700 text-center max-w-lg">
        Find your favorite recipes instantly! Start searching now.
      </p>

      <div className="mt-6 flex gap-2">
        <input
          type="text"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="p-3 border rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={searchRecipes}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>

      {loading && <p className="mt-6 text-gray-500">Loading recipes...</p>}

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {results.map((meal) => (
          <div
            key={meal.idMeal}
            className="bg-white rounded-xl shadow p-4 flex flex-col items-center"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-48 object-cover rounded-lg"
            />
            <h2 className="mt-4 font-semibold text-lg">{meal.strMeal}</h2>
            {meal.strSource && (
              <a
                href={meal.strSource}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-blue-600 hover:underline"
              >
                View Recipe
              </a>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}
