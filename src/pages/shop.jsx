import { Row, Col } from 'react-bootstrap';
import { productList } from '../data/items';
import ProductCard from '../components/ProductCard';
function Shop() {
	return (
		<Row xs={1} md={4} className="g-4">
			{productList.map((item) => (
				<Col align = 'center' >
					<ProductCard key={item.id} product={item} />
				</Col>
			))}
		</Row>
	);
}

export default Shop;
