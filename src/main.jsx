import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import store from './store'
import App from './App'

// Render the React application
ReactDOM.createRoot(document.getElementById('root')).render(

    // Provide Redux store to the entire application
    <Provider store={store}>
      {/* Display the main App component */}
      <App/>
      </Provider>
);