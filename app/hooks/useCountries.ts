import countries from 'world-countries';

const formattedCountries = countries.map((country) =>({

    values: country.cca2,
    label: country.name.common
}))


const useCountries = () => {
    const getAll = () => formattedCountries;

    const getByValue = (values:string) =>{
        return formattedCountries.find((item) => item.values === values)
    }

    return {
        getAll,
        getByValue
    }
}

export default useCountries;

