import { useContext } from 'react';

import { Card, Button, Form, Row, Col } from 'react-bootstrap';

import { CartContext } from '../context/CardContext';
function ProductCard({ product }) {
	const cart = useContext(CartContext);
	const productQuantity = cart.getProductQuantity(product.id);
	return (
		<Card className="my-2 card-bg">
			<Card.Body className="card-bg my-3">
				<Card.Img
					variant="top"
					src={product.image}
					height="200px"
					style={{ objectFit: 'cover' }}
				/>
				<Card.Title align="right" className="text-light pt-4">
					{product.title}
				</Card.Title>
				<Card.Text align="right" className="text-light">
					{product.price} $
				</Card.Text>
				{productQuantity > 0 ? (
					<>
						<Form as={Row}>
							<Form.Label
								column="true"
								sm="6"
								className="text-light"
							>
								تعداد{productQuantity}
							</Form.Label>
							<Col sm="6">
								<Button
									onClick={() => {
										cart.addItemToCart(product.id);
									}}
									className="mx-2 text-light"
									variant="btn btn-outline-secondary "
								>
									+
								</Button>
								<Button
									onClick={() => {
										cart.removeItemFromCart(product.id);
									}}
									className="mx-2 text-light"
									variant="btn btn-outline-secondary "
								>
									-
								</Button>
							</Col>
						</Form>

						<Button
							onClick={() => {
								cart.deleteItemFromCart(product.id);
							}}
							className="text-light my-4"
							variant="btn btn-outline-danger"
						>
							حذف از سبد خرید{' '}
						</Button>
					</>
				) : (
					<Button
						variant="btn btn-outline-secondary"
						className="text-light"
						onClick={() => cart.addItemToCart(product.id)}
					>
						خرید محصول
					</Button>
				)}
			</Card.Body>
		</Card>
	);
}

export default ProductCard;
