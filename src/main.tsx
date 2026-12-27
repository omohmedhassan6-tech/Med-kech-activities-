import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import Admin from './Admin.tsx';
import {loadContent} from './lib/loadContent';
import './index.css';

const root = createRoot(document.getElementById('root')!);
const isAdmin = window.location.hash === '#admin';

if (isAdmin) {
  root.render(<Admin />);
} else {
  loadContent().catch(() => {}).finally(() => root.render(<App />));
}
window.addEventListener('hashchange', () => {
  if (isAdmin !== (window.location.hash === '#admin')) window.location.reload();
});
