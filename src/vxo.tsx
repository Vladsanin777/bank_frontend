import {useSearchParams} from 'react-router-dom';
import Authorization from './Authorization';
function Password () {return(<>  <label>Введите пароль 
      <input id="phone" type="password" placeholder="*********" />
      </label></>)}
function Vxo() {
  const [searchParams] = useSearchParams();
  const method = searchParams.get('method');
  return (<>
    <div>
      <h1>Nexus bank</h1>
      <section>
      {method === 'phone' && (<>
      <form action=""></form>
      <label htmlFor="phone">Номер телефона:</label> 
      <input id="phone" type="tel" placeholder="+7 567 890 12 34" required/>
      <Password/></>)
      }
      </section>
      <section>
      {method === 'card' && (<>
      <form action=""></form>
      <label htmlFor="card">Введите номер карты</label>
      <input id="card" type='text' placeholder='xxxx xxxx xxxx xxxx '</>
      )}
      </section>
    </div>
  </>);
}
export default Vxo;