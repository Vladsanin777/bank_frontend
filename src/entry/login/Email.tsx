function Email() {
    return (
        <>
            <label>
                Введите почту
                <div
                    className="input-box"
                >
                    <i
                        className='bx bx-user'
                    />
                    <input
                        onChange={(e) => { }}
                        type='text'
                        placeholder='Name'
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
                        onChange = {(e) => { }}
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

export default Email
