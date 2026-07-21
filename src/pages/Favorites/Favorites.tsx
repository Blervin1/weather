import { useEffect, useState } from 'react'
import { AiOutlineDelete } from 'react-icons/ai'
import { useNavigate } from 'react-router-dom'
import { getWeather } from '../../api/weather'
import './Favorites.css'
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

const Favorites = () => {
	const navigate = useNavigate()
	const [favorites, setFavorites] = useState<string[]>(loadFavorites)
	const [temps, setTemps] = useState<Record<string, number | null>>({})

	const removeFavorite = (city: string) => {
		const updatedFavorites = favorites.filter(item => item !== city)
		localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites))
		setFavorites(updatedFavorites)
	}

	useEffect(() => {
		const fetchTemps = async () => {
			if (favorites.length === 0) {
				setTemps({})
				return
			}

			const entries = await Promise.all(
				favorites.map(async city => {
					try {
						const data = await getWeather(city)
						return [city, data.temp] as const
					} catch {
						return [city, null] as const
					}
				})
			)

			setTemps(Object.fromEntries(entries))
		}

		fetchTemps()
	}, [favorites])

	return (
		<div className="favorites-page container">
			<h1>Сторінка обраного</h1>

			{favorites.length === 0 ? (
				<p>Немає збережених міст.</p>
			) : (
				<ul className="favorites-list">
					{favorites.map(city => (
						<li
							key={city}
							className="favorite-item"
						>
							<button
								type="button"
								className="favorite-city"
								onClick={() => navigate(`/weather/${encodeURIComponent(city)}`)}
							>
								{city}
							</button>
							<span className="favorite-temp">
								{temps[city] != null ? `${temps[city]}°С` : '…'}
							</span>
							<button
								type="button"
								onClick={() => removeFavorite(city)}
								aria-label={`Remove ${city} from favorites`}
							>
								<AiOutlineDelete />
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	)
}

export default Favorites
