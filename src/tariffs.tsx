import { Link } from 'react-router';
import './Authorization.css';
const tariffs = [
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
];

const Tariffs = () => {
    return (
        <div className="tariffs-container">
            {tariffs.map((tariff) => (
                <div key={tariff.id} className="tariff">
                    <h3>{tariff.name}</h3>
                    <p>{tariff.description}</p> 
                    <Link className="bt" to={{ pathname: "./registration", search: `?id=${tariff.id}` }}  rel="noopener noreferrer">
                    Оформить 
                    </Link>
                </div>
            ))}
        </div>
    );
};
export default Tariffs;