// src/root.tsx (или root.jsx)
import {
	Navigate,
	Route,
	BrowserRouter as Router, // можно заменить на HashRouter для GitHub Pages
	Routes
} from 'react-router-dom'

import App from './App'
import Favorites from './pages/Favorites/Favorites'
import HomePage from './pages/HomePage/HomePage'

export const Root = () => (
	<Router>
		<Routes>
			<Route
				path="/"
				element={<App />}
			>
				<Route
					index
					element={<HomePage />}
				/>

				<Route
					path="weather/:city"
					element={<HomePage />}
				/>
				<Route
					path="favorites"
					element={<Favorites />}
				/>
				<Route
					path="home"
					element={
						<Navigate
							to="/"
							replace
						/>
					}
				/>
			</Route>
		</Routes>
	</Router>
)

export default Root
