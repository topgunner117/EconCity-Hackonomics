import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/700.css'
import '@fontsource/press-start-2p/400.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ShowcaseDemo } from './components/ShowcaseDemo'
import './styles.css'

const showcase = new URLSearchParams(window.location.search).get('showcase') === '1'

createRoot(document.getElementById('root')!).render(<StrictMode>{showcase ? <ShowcaseDemo /> : <App />}</StrictMode>)
