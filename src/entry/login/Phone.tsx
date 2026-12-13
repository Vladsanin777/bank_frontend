function Phone() {
    return (
        <>
            <label>
                Номер телефона:
                <div className="input-box">
                    <i className='bx bx-phone' />
                    <input
                        onChange={(e) => { }}
                        id="phone"
                        type="tel"
                        placeholder="+7 800 555 35 35"
                        required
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

export default Phone
