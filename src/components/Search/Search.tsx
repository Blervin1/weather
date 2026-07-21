import { GoSearch } from 'react-icons/go'
import './Search.css'

interface SearchProps {
	value: string
	onChange: (value: string) => void
	onSearch: () => void
}

const Search = ({ value, onChange, onSearch }: SearchProps) => {
	return (
		<label className="search-wrapper">
			<input
				className="search"
				placeholder="Введіть місто..."
				type="text"
				value={value}
				onChange={e => onChange(e.target.value)}
				onKeyDown={e => {
					if (e.key === 'Enter') {
						onSearch()
					}
				}}
			/>
			<GoSearch
				className="search-icon"
				onClick={onSearch}
			/>
		</label>
	)
}

export default Search
