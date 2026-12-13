import { useState } from 'react'
import './Login.css'


function Registration() {
    const[register,setRegister] = useState({
        surname: '',
        patronymic:'',
        name:'',
        phone:'',
        password:'',
        confirm_password:''
    })

    return (
        <>
            <div className ="wrapper">
                <label>Введите фамилию
                    <div className ="input-box">
                        <input
                            value={register.surname}
                            onChange={(e) => {
                                setRegister ({
                                    ...register,
                                    surname:e.target.value
                                })
                            }}
                            type="text"
                            name="surname"
                            required
                        />
                    </div>
                </label>
                <label>
                    Введите отчество
                    <div
                        className="input-box"
                    >
                        <input
                            value={register.patronymic}
                            onChange={(e) => {
                                setRegister({
                                    ...register,
                                    patronymic:e.target.value
                                })
                            }}
                            type="text"
                            name="patronymic"
                            required
                        />
                    </div>
                </label>
                <label>
                    Введите имя
                    <div className ="input-box">
                        <input
                            value={register.name}
                            onChange={(e) => {
                                setRegister({
                                    ...register,
                                    name:e.target.value
                                })
                            }}
                            type="text"
                            name="name"
                            required
                        />
                    </div>
                </label>
                <label>
                    Введите номер телефона
                    <div
                        className="input-box"
                    >
                        <input
                            value={register.phone}
                            onChange={(e) => {
                                setRegister({
                                    ...register,
                                    phone:e.target.value
                                })
                            }}
                            type="tel"
                            name="phone"
                            required
                            />
                    </div>
                </label>
                <label>Придумайте пароль
                    <div
                        className="input-box"
                    >
                        <input
                            value={register.password}
                            onChange={(e) => {
                                setRegister({
                                    ...register,
                                    password:e.target.value
                                })
                            }}
                            type="password"
                            name="password"
                            required
                        />
                    </div>
                </label>
                <label>
                    Подтвердите пароль
                    <div
                        className ="input-box"
                    >
                        <input
                            value={register.confirm_password}
                            onChange={(e) => {
                                setRegister({
                                    ...register,
                                    confirm_password:e.target.value
                                })
                            }}
                            type="password"
                            name="confirm_password"
                            required
                        />
                    </div>
                </label>
                <button
                    type="submit"
                >
                    Зарегистрироваться
                </button>
            </div>
        </>
    )
}

export default Registration
