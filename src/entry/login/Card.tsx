function Card() {
    return (
        <>
            <label>
                Введите номер карты
                <div
                    className="input-box"
                >
                    <i
                        className="bx bxs-credit-card"
                    /> 
                    <input
                        onChange={(e) => { }}
                        type='text'
                        minLength={16}
                        maxLength={16}
                        placeholder='xxxx xxxx xxxx xxxx'
                    />
                </div>
            </label>

            <label>
                Введите пароль
                <div
                    className="input-box"
                >
                    <i
                        className='bx bxs-lock-alt'
                    />
                    <input
                        onChange={(e) => { }}
                        type='password'
                        minLength={9}
                        maxLength={20}
                        placeholder='*******'
                        required
                    />     
                </div>
            </label>

            <button
                type="submit"
            >
                Войти
            </button>
        </>
    )
}

export default Card
