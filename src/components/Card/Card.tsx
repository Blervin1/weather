import { FaThermometerHalf, FaTint } from 'react-icons/fa'
import { WiBarometer, WiDayCloudy, WiStrongWind } from 'react-icons/wi'
import type { Weather } from '../../api/weather'
import './Card.css'

interface CardProps {
	weather: Weather
}

const Card = ({ weather }: CardProps) => {
	const date = new Date(weather.localtime)
	const formattedDate = new Intl.DateTimeFormat('uk-UA', {
		weekday: 'long',
		day: 'numeric',
		month: 'long'
	})
		.format(date)
		.replace(',', '')
		.replace(/^./, char => char.toUpperCase())

	return (
		<div className="card">
			<div className="card__header">
				<h1 className="card__title">
					{weather.name}, {weather.country}
				</h1>
				<p className="card__date">{formattedDate}</p>
			</div>

			<div className="card__body">
				<div className="card__weather">
					<img
						className="card__img"
						src={weather.icon}
						alt="Хмарно"
					/>
					<span className="card__temperature">{weather.temp.toFixed(0)}°С</span>
				</div>

				<ul className="card__details">
					<li className="card__detail-item">
						<FaTint color="#007bff" />
						Вологість: {weather.humidity}%
					</li>
					<li className="card__detail-item">
						<WiStrongWind color="#007bff" />
						Вітер: {weather.wind} м/с
					</li>
					<li className="card__detail-item">
						<WiBarometer color="#007bff" />
						Тиск: {weather.pressure} гПа
					</li>
					<li className="card__detail-item">
						<FaThermometerHalf color="#007bff" />
						Відчуття: {weather.feelslike.toFixed(0)}°С
					</li>
					<li className="card__detail-item">
						<WiDayCloudy color="#007bff" />
						Ймовірність дощу : {weather.chance_of_rain}%
					</li>
				</ul>
			</div>
		</div>
	)
}

export default Card
