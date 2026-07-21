import axios from 'axios'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

export interface WeatherHour {
	time: string
	temp: number
	icon: string
	chance_of_rain: number
}

export interface Weather {
	name: string
	region: string
	country: string
	localtime: string
	temp: number
	feelslike: number
	humidity: number
	wind: number
	pressure: number
	chance_of_rain: number
	icon: string
	condition: string
	hours: WeatherHour[]
}
const getWeatherIcon = (condition: string, isDay: number) => {
	const text = condition.toLowerCase()

	if (text.includes('thunder')) {
		return '/images/animated/thunder.svg'
	}

	if (text.includes('snow') || text.includes('sleet') || text.includes('ice')) {
		return `/images/animated/snowy-${isDay ? 1 : 4}.svg`
	}

	if (
		text.includes('rain') ||
		text.includes('drizzle') ||
		text.includes('shower')
	) {
		return `/images/animated/rainy-${isDay ? 3 : 6}.svg`
	}

	if (text.includes('cloud') || text.includes('overcast')) {
		return `/images/animated/cloudy-${isDay ? 'day-2' : 'night-1'}.svg`
	}

	if (text.includes('clear') || text.includes('sunny')) {
		return isDay ? '/images/animated/day.svg' : '/images/animated/night.svg'
	}

	return isDay ? '/images/animated/weather.svg' : '/images/animated/night.svg'
}

export const getWeather = async (city: string): Promise<Weather> => {
	const { data } = await axios.get(
		'https://api.weatherapi.com/v1/forecast.json',
		{
			params: {
				key: API_KEY,
				q: city,
				days: 1,
				aqi: 'no'
			}
		}
	)

	return {
		name: data.location.name,
		region: data.location.region,
		country: data.location.country,
		localtime: data.location.localtime,

		temp: data.current.temp_c,
		feelslike: data.current.feelslike_c,
		humidity: data.current.humidity,
		wind: data.current.wind_kph,
		pressure: data.current.pressure_mb,

		chance_of_rain: data.forecast.forecastday[0].day.daily_chance_of_rain,

		condition: data.current.condition.text,

		icon: getWeatherIcon(data.current.condition.text, data.current.is_day),

		hours: data.forecast.forecastday[0].hour.map(
			(hour: {
				time: string
				temp_c: number
				is_day: number
				chance_of_rain: number
				condition: {
					text: string
				}
			}) => ({
				time: hour.time.split(' ')[1],
				temp: Math.round(hour.temp_c),
				icon: getWeatherIcon(hour.condition.text, hour.is_day),
				chance_of_rain: hour.chance_of_rain
			})
		)
	}
}

export const getCityByCoords = async (lat: number, lon: number) => {
	const { data } = await axios.get(
		'https://nominatim.openstreetmap.org/reverse',
		{
			params: {
				lat,
				lon,
				format: 'json'
			},
			headers: {
				'Accept-Language': 'en'
			}
		}
	)

	return data.address.city || data.address.town || data.address.village
}
