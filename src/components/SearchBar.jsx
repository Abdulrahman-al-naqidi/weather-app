function SearchBar({ value, onChange, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch()
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="اكتب اسم المدينة..."
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 outline-none focus:border-blue-500 dark:bg-gray-800 dark:text-white dark:border-gray-600"
      />
      <button
        type="submit"
        className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
      >
        بحث
      </button>
    </form>
  )
}

export default SearchBar
