import React from 'react'
import ReactDOM from 'react-dom/client'
import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider
      defaultColorScheme="light"
      theme={{
        primaryColor: 'terracotta',
        primaryShade: 5,
        defaultRadius: 'md',
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        headings: {
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          fontWeight: '600',
        },
        colors: {
          terracotta: [
            '#FDECE8',
            '#F9D9CF',
            '#F3C6B7',
            '#ECB29E',
            '#E59F85',
            '#C96B50',
            '#B35A42',
            '#9D4933',
            '#863825',
            '#6F2817',
          ],
          sage: [
            '#F1F4F0',
            '#E2E8E2',
            '#D3DCD2',
            '#C4D0C3',
            '#B5C4B4',
            '#8FA38B',
            '#7A8C77',
            '#647562',
            '#4F5D4D',
            '#3A4638',
          ],
        },
      }}
    >
      <App />
    </MantineProvider>
  </React.StrictMode>,
)
