import { memo, useMemo } from 'react'
import {
	Area,
	AreaChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	XAxis
} from 'recharts'

import './WeatherDayChart.css'

type WeatherPoint = {
	time: string
	temp: number
	icon: string
}

interface WeatherDayChartProps {
	data: WeatherPoint[]
}

const chartMargin = {
	top: 10,
	right: 20,
	left: 20,
	bottom: 0
}

const tickStyle = {
	className: 'weather-chart__tick'
}

const gradientId = 'temperatureGradient'

export const WeatherDayChart = memo(({ data }: WeatherDayChartProps) => {
	const chartData = useMemo(() => {
		return data.slice(0, 24)
	}, [data])

	return (
		<section className="weather-chart">
			<h3 className="weather-chart__title">Температура протягом дня, °C</h3>

			<div className="weather-chart__content">
				<ResponsiveContainer
					width="100%"
					height={200}
				>
					<AreaChart
						data={chartData}
						margin={chartMargin}
					>
						<defs>
							<linearGradient
								id={gradientId}
								x1="0"
								y1="0"
								x2="0"
								y2="1"
							>
								<stop
									offset="5%"
									stopColor="#3b82f6"
									stopOpacity={0.35}
								/>

								<stop
									offset="95%"
									stopColor="#3b82f6"
									stopOpacity={0.05}
								/>
							</linearGradient>
						</defs>

						<CartesianGrid
							strokeDasharray="2 2"
							vertical={false}
						/>

						<XAxis
							dataKey="time"
							interval={1}
							minTickGap={20}
							tickMargin={8}
							tick={tickStyle}
						/>

						<Tooltip formatter={value => [`${value}°C`, 'Температура']} />

						<Area
							type="monotone"
							dataKey="temp"
							stroke="#2563eb"
							strokeWidth={2}
							fill={`url(#${gradientId})`}
							isAnimationActive={false}
							dot={false}
							activeDot={{
								r: 5
							}}
						/>
					</AreaChart>
				</ResponsiveContainer>
			</div>
		</section>
	)
})
