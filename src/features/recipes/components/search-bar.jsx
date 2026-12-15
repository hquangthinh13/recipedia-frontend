import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { getRecipeSuggestions } from '../api/recipe-reads';

const SearchBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [searchInput, setSearchInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    setSearchInput(q);
  }, [location.search]);

  // apply URL update
  const navigateSearch = (query) => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    params.set('page', 1);

    navigate({
      pathname: '/recipes',
      search: params.toString(),
    });
  };

  const handleSearchClick = () => {
    setSubmitted(true);
    navigateSearch(searchInput);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearchClick();
  };

  const handleSuggestionClick = (kw) => {
    setSubmitted(true);
    navigateSearch(kw);
  };

  // Fetch suggestions (dedicated API)
  useEffect(() => {
    setSuggestions([]);
    setLoading(false);
    if (submitted) return;

    const q = searchInput.trim();
    if (q.length < 2) return;

    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        const { data } = await getRecipeSuggestions(q, controller.signal);
        if (!controller.signal.aborted) setSuggestions(data?.suggestions || []);
      } catch (err) {
        if (!controller.signal.aborted) console.error('Could not load recipe suggestions:', err.code);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 200);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [searchInput, submitted]);

  return (
    <div className="relative hidden md:flex flex-row md:w-sm lg:w-md items-center gap-2">
      <Input
        value={searchInput}
        onChange={(e) => {
          setSubmitted(false);
          setSearchInput(e.target.value);
        }}
        onKeyDown={handleKeyDown}
        placeholder="Search ingredients and recipes..."
        className=""
      />
      <Button disabled={loading} size="icon" aria-label="Search recipes" onClick={handleSearchClick} className="cursor-pointer">
        <Search />
      </Button>
      <div>
        {/* Suggestions */}
        {!submitted && suggestions.length > 0 && (
          <div className="absolute top-full mt-2 left-0 w-full bg-white border shadow z-20 rounded-md">
            {suggestions.map((s, i) => (
              <button
                key={i}
                type="button"
                className="block w-full text-left px-3 py-2 cursor-pointer hover:bg-secondary"
                onClick={() => handleSuggestionClick(s)}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>{' '}
    </div>
  );
};

export default SearchBar;
