import { FaSearch } from "react-icons/fa";
import { FILTER_OPTIONS } from "../constants/FilterOptions";
import { useCountries } from "../hooks/useCountries";
import CountryCard from "../components/CountryCard";
import { useState } from "react";
import type { RegionFilter } from "../types";

export default function IndexPage() {
  const { countries, error, loading } = useCountries()

  const [filter, setFilter] = useState<RegionFilter>("Americas")
  const [searchCountry, setSearchCountry] = useState("")

  if (error) {
    return <p className="dark:text-white">{error}</p>
  }

  const filteredCountries = countries
    ? countries.filter((c) => {
      const matchesRegion = filter === "All" || c.region === filter;
      const matchesSearch = c.name.toLowerCase().includes(searchCountry.toLowerCase());
      return matchesRegion && matchesSearch;
    })
    : [];


  return (
    <div className="px-4 py-8 md:px-20 min-h-[calc(100vh-80px)]">
      <div className="flex flex-col md:flex-row md:justify-between gap-10 md:gap-0 mb-10">
        <div className="flex items-center bg-white dark:bg-blue-900 shadow-md rounded-md px-8 py-4 w-full md:w-120 text-grey-400 dark:text-white transition-colors duration-200">
          <FaSearch className="mr-6 text-lg" />
          <input
            className="bg-transparent outline-none w-full placeholder-grey-400 dark:placeholder-white font-semibold"
            type="text"
            placeholder="Search for a country..."
            value={searchCountry}
            onChange={e => setSearchCountry(e.target.value)}
          />
        </div>
        <select
          className="bg-white dark:bg-blue-900 shadow-md rounded-md px-6 py-4 w-50 text-grey-950 dark:text-white outline-none cursor-pointer transition-colors duration-200 font-semibold"
          value={filter}
          onChange={e => setFilter(e.target.value as RegionFilter)}
        >
          {FILTER_OPTIONS.map((c) => (
            <option value={c.value} key={c.value}>{c.label}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="dark:text-white font-bold text-xl">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 lg:gap-16">
          {filteredCountries?.map(country => (
            <CountryCard key={country.name} country={country} />
          ))}
        </div>
      )}
    </div>
  )
}
