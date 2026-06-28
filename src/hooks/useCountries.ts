import { useEffect, useState } from "react";
import type { Country } from "../types";

export function useCountries() {
    const [countries, setCountries] = useState<Country[] | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchMockData = async () => {
            try {
                setLoading(true)
                await new Promise((resolve) => setTimeout(resolve, 800))
                const response = await fetch(`${import.meta.env.BASE_URL}data.json`)
                const data = await response.json()

                setCountries(data)
                setError(null)
            } catch (err) {
                setError("Failed to load countries data.")
            } finally {
                setLoading(false)
            }
        }
        fetchMockData()
    }, [])

    return { countries, loading, error }
}