import { useEffect, useState } from "react"
import { Link, useParams, useNavigate } from "react-router-dom"
import type { Country } from "../types"
import { IoMdArrowRoundBack } from "react-icons/io";
import { AiFillHome } from "react-icons/ai";


export default function CountryDetail() {

    const { countryName } = useParams()
    const [country, setCountry] = useState<Country | null>(null)
    const [allCountries, setAllCountries] = useState<Country[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchSingleCountry = async () => {
            try {
                setLoading(true)
                const response = await fetch(`${import.meta.env.BASE_URL}data.json`)
                const fetchedData = await response.json()
                setAllCountries(fetchedData)
                await new Promise((resolve) => setTimeout(resolve, 600))

                const foundCountry = fetchedData.find((c: Country) => c.name === countryName)

                setCountry(foundCountry ? foundCountry : null)
            } catch (error) {
                console.error("Failed to fetch country data", error)
                setCountry(null)
            } finally {
                setLoading(false)
            }
        }
        if (countryName) {
            fetchSingleCountry();
        }
    }, [countryName])

    const navigate = useNavigate()

    return (
        <div className="px-8 py-10 md:px-20 md:py-16 min-h-[calc(100vh-80px)] text-grey-950 dark:text-white transition-colors duration-200">
            <div className="flex items-center gap-4 mb-16">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center justify-center gap-2 bg-white dark:bg-blue-900 shadow-[0_0_5px_0_rgba(0,0,0,0.1)] dark:shadow-md px-8 py-2 rounded-md transition-all duration-200 hover:scale-105"
                >
                    <IoMdArrowRoundBack className="text-xl" />
                    Back
                </button>
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center justify-center gap-2 bg-white dark:bg-blue-900 shadow-[0_0_5px_0_rgba(0,0,0,0.1)] dark:shadow-md px-8 py-2 rounded-md transition-all duration-200 hover:scale-105"
                >
                    <AiFillHome className="text-xl" />
                    Home
                </button>
            </div>

            {loading ? (
                <p className="font-bold text-xl">Loading...</p>
            ) : !country ? (
                <p className="font-bold text-xl">Country not found</p>
            ) : (
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-28">
                    <img className="w-full lg:w-1/2 max-w-2xl h-auto object-cover shadow-sm" src={country.flags.svg} alt={country.name} />

                    <div className="flex flex-col w-full lg:w-1/2">
                        <h2 className="font-extrabold text-3xl mb-6 lg:mb-8">{country.name}</h2>

                        <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-4 mb-12 lg:mb-16">
                            <div className="flex flex-col gap-3">
                                <p className="font-semibold">Native Name: <span className="font-light">{country.nativeName}</span></p>
                                <p className="font-semibold">Population: <span className="font-light">{country.population.toLocaleString()}</span></p>
                                <p className="font-semibold">Region: <span className="font-light">{country.region}</span></p>
                                <p className="font-semibold">Sub Region: <span className="font-light">{country.subregion}</span></p>
                                <p className="font-semibold">Capital: <span className="font-light">{country.capital ?? "None"}</span></p>
                            </div>

                            <div className="flex flex-col gap-3">
                                <p className="font-semibold">Top Level Domain: <span className="font-light">{country.topLevelDomain.join(", ")}</span></p>
                                <p className="font-semibold">Currencies: <span className="font-light">{country.currencies?.map(c => c.name).join(", ") ?? "None"}</span></p>
                                <p className="font-semibold">Languages: <span className="font-light">{country.languages.map(l => l.name).join(", ")}</span></p>
                            </div>
                        </div>

                        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                            <p className="font-semibold whitespace-nowrap text-lg lg:text-base">Border Countries: </p>
                            {!country.borders || country.borders.length === 0 ? (
                                <p className="font-light">None</p>
                            ) : (
                                <div className="flex flex-wrap gap-3">
                                    {country.borders.map(borderCode => {
                                        const borderCountry = allCountries.find(c => c.alpha3Code === borderCode);
                                        if (!borderCountry) return null;
                                        return (
                                            <Link
                                                key={borderCode}
                                                to={`/country/${borderCountry.name}`}
                                                className="bg-white dark:bg-blue-900 shadow-[0_0_4px_0_rgba(0,0,0,0.15)] dark:shadow-md px-6 py-1 rounded-sm text-sm transition-transform hover:scale-105 duration-200"
                                            >
                                                {borderCountry.name}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
