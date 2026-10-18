import { ThemeProvider } from '@trenaryja/ui'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './env'
import './index.css'

const root = document.querySelector('#root')
if (!root) throw new Error('index.html has no #root element')

createRoot(root).render(
	<StrictMode>
		<ThemeProvider>
			<App />
		</ThemeProvider>
	</StrictMode>,
)
