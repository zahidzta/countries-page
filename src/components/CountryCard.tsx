import { Link } from "react-router-dom"
import type { Country } from "../types"

type CountryCardProps = {
    country: Country
}

export default function CountryCard({ country }: CountryCardProps) {
    return (
        <Link to={`/country/${country.name}`}>
            <div className="bg-white dark:bg-blue-900 shadow-md rounded-md overflow-hidden text-grey-950 dark:text-white transition-all hover:scale-105 duration-300 cursor-pointer h-full">
                <img className="w-full h-40 object-cover" src={country.flags.svg} alt={country.name} />
                <div className="p-6 pb-10">
                    <h2 className="font-extrabold text-xl mb-4">{country.name}</h2>
                    <p className="font-semibold text-sm mb-1">
                        Population: <span className="font-light text-grey-400 dark:text-grey-50">{country.population.toLocaleString()}</span>
                    </p>
                    <p className="font-semibold text-sm mb-1">
                        Region: <span className="font-light text-grey-400 dark:text-grey-50">{country.region}</span>
                    </p>
                    <p className="font-semibold text-sm mb-1">
                        Capital: <span className="font-light text-grey-400 dark:text-grey-50">{country.capital ?? "None"}</span>
                    </p>
                </div>
            </div>
        </Link>
    )
}
