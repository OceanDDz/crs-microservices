import { useState } from 'react'; 
import { useCourses } from './api/useCourses'; 
import SearchBox from './components/SearchBox'; 
import CourseList from './components/CourseList'; 
import Pagination from './components/Pagination'; 
import ApiKeysPage from './pages/ApiKeysPage';

function App() { 
  const [showApiKeys, setShowApiKeys] = useState(false);
  const [keyword, setKeyword] = useState(''); 
  const [page, setPage] = useState(0); 
  const { courses, totalPages, state, errorMessage, refetch } = useCourses(keyword, page); 

  const handleSearch = (newKeyword: string) => { 
    setKeyword(newKeyword); 
    setPage(0); // moi lan tim kiem moi, luon quay ve trang dau
  }; 

  return ( 
    <div style={{ padding: 24, fontFamily: 'sans-serif', maxWidth: 800, margin: '0 auto' }}>
      <button 
        onClick={() => setShowApiKeys(!showApiKeys)}
        style={{ marginBottom: 16, padding: '8px 16px', background: '#333', color: 'white', borderRadius: 4, cursor: 'pointer' }}
      >
        {showApiKeys ? 'Quay lai Danh sach mon hoc' : 'Mo trang Quan ly API Key (Admin)'}
      </button>

      {showApiKeys ? (
        <ApiKeysPage />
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
