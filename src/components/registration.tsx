import { useState } from 'react';
import './Login.css'
export default function Registration() {
    const[register,setRegister] = useState({
        surname: '',
        patronymic:'',
        name:'',
        phone:'',
        password:'',
        confirm_password:''
   });
    return(<><div className ="input-box">
    <label>Введите фамилию
        <input value ={register.surname} onChange={(e) => {setRegister ({...register 
            ,surname:e.target.value})}} type="text" name="surname" required/>
    </label>
    </div>
     <label>Введите отчество
        <input value = {register.patronymic} onChange={(e) => {setRegister ({...register, patronymic:e.target.value})}}type="text" name="patronymic" required/>
    </label>
     <label>Введите имя
        <input value = {register.name} onChange={(e)=>{setRegister({...register,name:e.target.value})}}type="text" name="name" required/>
    </label>
    <label>Введите номер телефона
        <input value = {register.phone} onChange={(e) => {setRegister({...register, phone:e.target.value})}}type="tel" name="phone" required/>
    </label>
    <label>Придумайте пароль
        <input value = {register.password} onChange={(e) => {setRegister({...register, password:e.target.value})}} type="password" name="password" required/>
    </label>
    <label>Подтвердите пароль
        <input value = {register.password} onChange={(e) => {setRegister({...register, password:e.target.value})}} type="password" name="confirm_password" required/>
    </label>
    <button type="submit">Зарегистрироваться</button>
</>)}