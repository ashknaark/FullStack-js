import { Container } from 'react-bootstrap';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/Navbar';
import Shop from './pages/shop';
import { CartProvider } from './context/CardContext';
function App() {
	return (
		<CartProvider>
			<Container>
				<NavBar />

				<Routes>
					<Route index element={<Shop />} />
				</Routes>
			</Container>
		</CartProvider>
	);
}

export default App;
