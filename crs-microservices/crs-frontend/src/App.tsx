import { useState, useEffect } from 'react'; 
import { useCourses } from './api/useCourses'; 
import SearchBox from './components/SearchBox'; 
import CourseList from './components/CourseList'; 
import Pagination from './components/Pagination'; 
import ApiKeysPage from './pages/ApiKeysPage';
import AdminLogin from './components/AdminLogin';

function App() { 
  const [showApiKeys, setShowApiKeys] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [keyword, setKeyword] = useState(''); 
  const [page, setPage] = useState(0); 
  const { courses, totalPages, state, errorMessage, refetch } = useCourses(keyword, page); 

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token && role === 'ADMIN') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleSearch = (newKeyword: string) => { 
    setKeyword(newKeyword); 
    setPage(0); // moi lan tim kiem moi, luon quay ve trang dau
  }; 

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsLoggedIn(false);
    setShowApiKeys(false);
  };

  return ( 
    <div style={{ padding: 24, fontFamily: 'sans-serif', maxWidth: 800, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <button 
          onClick={() => setShowApiKeys(!showApiKeys)}
          style={{ padding: '8px 16px', background: '#333', color: 'white', borderRadius: 4, cursor: 'pointer', border: 'none' }}
        >
          {showApiKeys ? 'Quay lai Danh sach mon hoc' : 'Mo trang Quan ly API Key (Admin)'}
        </button>
        
        {isLoggedIn && (
          <button 
            onClick={handleLogout}
            style={{ padding: '8px 16px', background: '#dc3545', color: 'white', borderRadius: 4, cursor: 'pointer', border: 'none' }}
          >
            Dang xuat
          </button>
        )}
      </div>

      {showApiKeys ? (
        isLoggedIn ? <ApiKeysPage /> : <AdminLogin onLoginSuccess={() => setIsLoggedIn(true)} />
      ) : (
        <>
          <h1>Danh sach mon hoc</h1>
          <SearchBox onSearch={handleSearch} />
          <div style={{ marginTop: 16 }}>
            <CourseList
              courses={courses}
              state={state}
              errorMessage={errorMessage}
              onRetry={refetch}
            />
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  ); 
} 

export default App;
