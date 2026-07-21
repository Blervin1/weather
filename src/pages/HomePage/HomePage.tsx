import { useEffect, useState } from 'react'
import { AiOutlineDelete } from 'react-icons/ai'
import { IoIosHeartEmpty } from 'react-icons/io'
import { useParams } from 'react-router-dom'
import { getCityByCoords, getWeather, type Weather } from '../../api/weather'
import Card from '../../components/Card'
import Search from '../../components/Search'
import { WeatherDayChart } from '../../components/WeatherDayChart/WeatherDayChart'
import { WeatherHours } from '../../components/WeatherHours/WeatherHours'
import './HomePage.css'

const FAVORITES_KEY = 'favoriteCities'

const loadFavorites = (): string[] => {
	try {
		const savedItem = localStorage.getItem(FAVORITES_KEY)
		const parsed = savedItem ? JSON.parse(savedItem) : []

		return Array.isArray(parsed)
			? parsed.filter(item => typeof item === 'string')
			: []
	} catch {
		return []
	}
}

const saveFavorites = (favorites: string[]) => {
	localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
}

const HomePage = () => {
	const { city: routeCity } = useParams()
	const [weather, setWeather] = useState<Weather | null>(null)
	const [city, setCity] = useState('')
	const [favorites, setFavorites] = useState<string[]>(loadFavorites)
	const [isLoading, setIsLoading] = useState(true)

	const isFavorite = weather ? favorites.includes(weather.name) : false

	const toggleFavorite = () => {
		const favoriteCity = weather?.name || city.trim()

		if (!favoriteCity) return

		const updatedFavorites = favorites.includes(favoriteCity)
			? favorites.filter(item => item !== favoriteCity)
			: [...favorites, favoriteCity]

		saveFavorites(updatedFavorites)
		setFavorites(updatedFavorites)
	}

	const removeFavorite = () => {
		const favoriteCity = weather?.name || city.trim()

		if (!favoriteCity) return

		const updatedFavorites = favorites.filter(item => item !== favoriteCity)

		saveFavorites(updatedFavorites)
		setFavorites(updatedFavorites)
	}

	const loadWeather = async (targetCity: string) => {
		setIsLoading(true)
		try {
			const data = await getWeather(targetCity)
			setWeather(data)
		} finally {
			setIsLoading(false)
		}
	}

	const handleSearch = async (query: string) => {
		if (!query.trim()) return

		await loadWeather(query)
	}

	useEffect(() => {
		const loadInitialWeather = async () => {
			if (routeCity) {
				await loadWeather(decodeURIComponent(routeCity))
				return
			}

			navigator.geolocation.getCurrentPosition(
				async ({ coords }) => {
					const city = await getCityByCoords(coords.latitude, coords.longitude)

					await loadWeather(city)
				},
				() => {
					loadWeather('Warsaw')
				}
			)
		}

		loadInitialWeather()
	}, [routeCity])

	const handleInputSearch = () => {
		handleSearch(city)
		setCity('')
	}

	if (!weather || isLoading) return <p>Loading...</p>

	return (
		<div className="container">
			<main className="main-content">
				<div className="search-favorite">
					<Search
						value={city}
						onChange={setCity}
						onSearch={handleInputSearch}
					/>

					<div className="buttons-favorite">
						<button
							onClick={toggleFavorite}
							className={isFavorite ? 'favorite active' : 'favorite'}
						>
							<IoIosHeartEmpty size={35} />
						</button>

						<button onClick={removeFavorite}>
							<AiOutlineDelete size={35} />
						</button>
					</div>
				</div>

				<div className="weather-info">
					<Card weather={weather} />

					<WeatherHours data={weather.hours} />

					<WeatherDayChart data={weather.hours} />
				</div>
			</main>
		</div>
	)
}

export default HomePage
