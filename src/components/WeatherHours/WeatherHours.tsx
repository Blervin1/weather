import { memo } from 'react'
import './WeatherHours.css'

type WeatherPoint = {
	time: string
	temp: number
	icon: string
}

interface Props {
	data: WeatherPoint[]
}

export const WeatherHours = memo(({ data }: Props) => {
	return (
		<div className="weather-hours">
			<ul className="weather-card">
				{data.map(item => (
					<li
						className="weather-hour"
						key={item.time}
					>
						<p className="weather-hour-time">{item.time}</p>

						<img
							className="weather-hour-icon"
							src={item.icon}
							alt="weather"
							loading="lazy"
						/>

						<p className="weather-hour-temp">{item.temp}°</p>
					</li>
				))}
			</ul>
		</div>
	)
})
