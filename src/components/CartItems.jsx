import { getProductData } from '../data/items';
import { useContext } from 'react';
import { CartContext } from '../context/CardContext';
import { Button } from 'react-bootstrap';
const CartItems = ({ id, quantity }) => {
	const cart = useContext(CartContext);
	const productData = getProductData(id);

	return (
		<>
			<p>{productData.title}</p>
			<p>{quantity} : تعداد</p>
			<p>{quantity * productData.price}: قیمت </p>

			<Button
				onClick={() => {
					cart.deleteItemFromCart(id);
				}}
				variant="btn btn-outline-danger"
				className="mb-5 text-danger"
				size="sm"
			>
				حذف
			</Button>
		</>
	);
};
export default CartItems;
