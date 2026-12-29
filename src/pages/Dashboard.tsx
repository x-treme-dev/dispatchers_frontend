import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import corpIcon from '../assets/voda_logo.png';

export function Dashboard() {
  const { getUser, logout } = useAuth();
  const user = getUser();
  const navigate = useNavigate();   

   const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };
  
  console.log(user);

  return (
    <>

      <div className='top-control-panel'>
         <div className='top-control-panel__left'>
            <Link className='top-control-row-panel__logo' to="/">
              <img  className='top-control-panel__logo_img' src={corpIcon} alt="Home" />
            </Link> 
            <div className='top-control-panel__info'>
              <p className='top-control-panel__info_p'><span className='top-control-panel__info_span'>Role in system:</span> {user?.role || 'Не указан'}</p>
              <p className='top-control-panel__info_p'><span className='top-control-panel__info_span'>Nickname:</span> {user?.name || 'User'}</p>
              <p className='top-control-panel__info_p'><span className='top-control-panel__info_span'>Login:</span> {user?.email || 'Не указан'}</p>
              </div>
          </div>
          <div className='top-control-panel__right'>
                    <Link to="/login" onClick={handleLogout}>Выйти</Link>
          </div>
          
      </div>
      
      <div className='container'>
           <nav>
             <div>
             
             
             </div>
             <p>
             {/* 
              <Link to="/register">Создать заявку</Link> 
              <Link to="/tickets">Все заявки</Link> */
              }
               </p>
            </nav>
   
      </div>
    </>
  );
}