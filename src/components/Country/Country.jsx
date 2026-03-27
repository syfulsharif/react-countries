import React, { useState } from 'react';
import './Country.css';

const Country = ({ country, handleVisitedCountries }) => {
    const [visited, setVisited] = useState(false);
    console.log("countries visited: ");
    const handleVisited = () => {
        setVisited(!visited);
        handleVisitedCountries(country);
    };
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Country: {country.name.common}</h3>
            <h4>Population: {country.population.population}</h4>
            <p>Area: {country.area.area} {country.area.area > 300000 ? '(Large Country)' : '(Small Country)'}</p>
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Mark as Visited' }
            </button>
        </div>
    );
};

export default Country;