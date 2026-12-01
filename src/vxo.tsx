import {Form, useSearchParams} from 'react-router-dom';
import {useState} from 'react'
import Authorization from './Authorization';
import type { ChangeEvent } from 'react';
import './vxo.css'

export default function Vxo() {
  const [searchParams] = useSearchParams();
  const method = searchParams.get('method');  
  const[forms,SetForms] = useState({
        login:'',
        password:'',
        number_card:'',
        number:''
      });

  function handle_loginChange(e: ChangeEvent<HTMLInputElement>){
    SetForms({...forms,
      login: e.target.value
    })
  }

    function handle_passwordChange(e: ChangeEvent<HTMLInputElement>){
      SetForms({...forms,
        password: e.target.value
      })
    }

    function handle_number_cardChange(e:ChangeEvent<HTMLInputElement>)
    {SetForms({...forms,
      number_card:e.target.value
    })
  }

    function hanle_numberChange(e:ChangeEvent<HTMLInputElement>)
    {SetForms({...forms,
      number:e.target.value
    })}

return (<>
    
     
      <div className='wrapper'>
      <h1>Nexus bank</h1>
      {method === 'phone' && (<>
      <form action=''  method='post'>
      <label >Номер телефона:
      <input value ={forms.number} onChange = {hanle_numberChange}id="phone" type="tel"  placeholder="+7 800 555 35 35" required/>
      </label> 
      <label >Введите пароль:
      <input value={forms.password} onChange = {handle_passwordChange} type ='password' placeholder='*******' required/>
      </label>
      </form>
      </>
     )
      }
      
      {method ==='card' && (<>
      <form action='' method='post' >      
      <label>Введите номер карты
      <input value={forms.number_card} onChange = {handle_number_cardChange}type = 'text'  placeholder = 'xxxx xxxx xxxx xxxx '/>
      </label>
       <label >Введите пароль:
      <input value={forms.password} onChange = {handle_passwordChange}type ='password'placeholder='*******'  required/>
      </label>
      </form>
      </>
      )}
      {method === 'login' && (<>
      <form action=''  method='post' >
      <label >Введите логин
      <input value={forms.login} onChange={handle_loginChange} type = 'text'placeholder='Name' required/>
      <i className='bx bx-user'></i>
      </label>
      <label >Введите пароль
        <input  value = {forms.password} onChange={handle_passwordChange} type ='password' placeholder = '*******' required/>
      <i className='bx bxs-lock-alt'></i>
      </label>
      </form>
      </>)}
    </div>
  </>);
}
