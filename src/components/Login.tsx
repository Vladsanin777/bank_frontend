import {Form, useSearchParams} from 'react-router-dom'
import {useState} from 'react'
import Authorization from '../Authorization'
import type { ChangeEvent } from 'react'
import './Login.css'
import 'boxicons/css/boxicons.min.css'


function Login() {
    const [searchParams] = useSearchParams()
    const method = searchParams.get('method')
    const[forms,SetForms] = useState({
        login:'',
        password:'',
        number_card:'',
        number:''
    })
 
    return (
        <>
            <div className='wrapper'>
                <h1>Nexus bank</h1>
                {method === 'phone' && (
                    <>
                        <form
                            action=''
                            method='post'
                        >
                            <label>
                                Номер телефона:
                                <div className="input-box">
                                    <i className='bx bx-phone' />
                                    <input
                                        value={forms.number}
                                        onChange={(e) => {
                                            SetForms({
                                                ...forms,
                                                number: e.target.value
                                            })
                                        }}
                                        id="phone"
                                        type="tel"
                                        minLength={9}
                                        maxLength={10}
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
                                        value={forms.password}
                                        onChange={(e) => {
                                            SetForms({
                                                ...forms,
                                                password: e.target.value
                                            })
                                        }}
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
                        </form>
                    </>
                )}
                {method ==='card' && (
                    <>
                        <form
                            action=''
                            method='post'
                        >     
                            <label>
                                Введите номер карты
                                <div
                                    className="input-box"
                                >
                                    <i
                                        className="bxs bxs-credit-card"
                                    /> 
                                    <input
                                        value={forms.number_card}
                                        onChange={(e) => {
                                            SetForms({
                                                ...forms,
                                                number_card: e.target.value
                                            })
                                        }}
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
                                        value={forms.password}
                                        onChange={(e) => {
                                            SetForms({
                                                ...forms,
                                                password: e.target.value
                                            })
                                        }}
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
                        </form>
                    </>
                )}
                {method === 'login' && (
                    <>
                        <form
                            action=''
                            method='post'
                        >
                            <label>
                                Введите логин 
                                <div
                                    className="input-box"
                                >
                                    <i
                                        className='bx bx-user'
                                    />
                                    <input
                                        value={forms.login}
                                        onChange={(e) => {
                                            SetForms({
                                                ...forms,
                                                login: e.target.value
                                            })
                                        }}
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
                                        value={forms.password}
                                        onChange = {(e) => {
                                            SetForms({
                                                ...forms,
                                                password: e.target.value
                                            })
                                        }}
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
                        </form>
                    </>
                )}
            </div>
        </>
    )
}

export default Login
