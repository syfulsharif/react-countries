import React, { use } from 'react';
import Country from './Country';

const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    // console.log(countriesData.countries);
    return (
        <div>
            <h1>Countries {countries.length}</h1>
            {
                countries.map(country => <Country country={country} key={country.code} />)
            }
        </div>
    );
};

export default Countries;