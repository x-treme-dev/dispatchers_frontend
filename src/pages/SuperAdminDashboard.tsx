import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import corpIcon from '../assets/voda_logo.png';
import { useState } from 'react';

 

export function SuperAdminDashboard() {
  const { getUser, logout } = useAuth();
  const user = getUser();
  const navigate = useNavigate();  
  const [view, setView] = useState(''); 

   const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };
  
  console.log(user);

  return (
    <>

      <div className='top-panel'>
          <div className='top-panel__left'>
              <Link className='top-panel__left_logo' to="/">
                <img  className='top-panel__left_logo_img' src={corpIcon} alt="Home" />
              </Link> 
              <div className='top-panel__left_info'>
                <p className='top-panel__left_info_p'><span className='top-panel__left_info_span'>Role in system:</span> {user?.role || 'Не указан'}</p>
                <p className='top-panel__left_info_p'><span className='top-panel__left_info_span'>Nickname:</span> {user?.name || 'User'}</p>
                <p className='top-panel__left_info_p'><span className='top-panel__left_info_span'>Login:</span> {user?.email || 'Не указан'}</p>
              </div>
            </div>
            
           
                <div className='top-panel__center'>
                      <div className='top-panel__center_select-user'>
                        <select className='top-panel__center_select-user_list' value={view} onChange={(e) => setView(e.target.value)}>
                        <option className='top-panel__center_select-user_list_opt' >Пользователи</option>
                        <option className='top-panel__center_select-user_list_opt' value="#">Создать</option>
                        </select>
                       </div>
                      {/*
                       <div className='top-panel__center_select-user'>
                        <select className='top-panel__center_select-user_list' value={view} onChange={(e) => setView(e.target.value)}>
                        <option className='top-panel__center_select-user_list_opt' >Пользователи</option>
                        <option className='top-panel__center_select-user_list_opt' value="#">Создать</option>
                        </select>
                       </div> */}
                </div>

                <div className='top-panel__right'>
                            <Link className='top-panel__right_link' to="/login" onClick={handleLogout}>Выйти</Link>
                </div> 
             
      </div>
      
      <div className='container'>
        {/*  <nav>
             <p>
              <Link to="/register">Создать</Link>
              <Link to="/tickets">Все пользователи</Link>
              </p>
            </nav> */}
   
      </div>
    </>
  );
}