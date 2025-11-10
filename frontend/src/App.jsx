import EventManagement from './components/EventMangemnet';
import { Bounce, ToastContainer } from 'react-toastify';

function App() {
  return (<>
    <EventManagement />

    <ToastContainer 
      position="top-right"
      autoClose={2000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Bounce} /></>
  );
}


export default App;