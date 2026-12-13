import {
    Link
} from 'react-router'


const rates = [
    {
        id: 1,
        name: "Basic",
        description: "Бесплатное обслуживание, виртуальная карта, переводы и контроль расходов."
    },
    {
        id: 2,
        name: "Standard",
        description: "Физическая карта, увеличенные лимиты переводов, кешбэк и расширенная история операций."
    },
    {
        id: 3,
        name: "Premium",
        description: "Повышенный кешбэк, обслуживание без комиссии, увеличенные лимиты и персональная поддержка."
    }
]

function Rates() {
    return (
        <div
            className="rates-container"
        >
            {rates.map((rate) => (
                <div
                    key={rate.id}
                    className="rate"
                >
                    <h3>
                        {rate.name}
                    </h3>

                    <p>
                        {rate.description}
                    </p> 

                    <Link
                        className="bt"
                        to={{
                            pathname: "/registration",
                            search: `?id=${rate.id}`
                        }}
                        rel="noopener noreferrer"
                    >
                        Оформить 
                    </Link>
                </div>
            ))}
        </div>
    )
}

export default Rates
