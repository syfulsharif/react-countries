import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';

const Countries = ({ countriesPromise }) => {
    const [vistedCountries, setVisitedCountries] = useState([]);

    const handleVisitedCountries = (country) => {
        console.log("visited country: ", country);
        const newVisitedCountries = [...vistedCountries, country];
        setVisitedCountries(newVisitedCountries);
    }
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;

    return (
        <div className='countries-container'>
            <h1>Countries {countries.length}</h1>
            <h3>Visited Countries {vistedCountries.length}</h3>
            <div className='countries'>
                {
                    countries.map(country => <Country country={country} key={country.cca3.cca3} handleVisitedCountries={handleVisitedCountries} />)
                }
            </div>

        </div>
    );
};

export default Countries;