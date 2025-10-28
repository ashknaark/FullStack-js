import { useContext, useState } from 'react';
import { Navbar as NavBarBs, Button , Modal} from 'react-bootstrap';
import { BsCart } from 'react-icons/bs';
import { CartContext } from '../context/CardContext';
import CartItems from './CartItems';
function NavBar() {

	

	const[showModal , setShowModal] = useState(false);
	const cart = useContext(CartContext);

	const productsCount = cart.items.reduce((sum , products)=> sum + products.quantity 
	, 0 )

	const handleShowMOdal = () =>{
		setShowModal(true)
	}

	const handleCloseModal = () =>{
		setShowModal(false)
	}

	async function checkout(){
		fetch("http://localhost:3000", {
			"method" : 'POST',
			"headers" : {"Content-Type" : "application/json"} ,
			"body" : JSON.stringify({items : cart.items})
		})
	}

	return (
		<>
		<NavBarBs className='border-bottom border-secondary'>
			<NavBarBs.Collapse className='justify-content-end'>
				<Button 
                variant='btn btn-outline-secondary' 
                className='text-light' onClick={handleShowMOdal}  >
				<BsCart className='mx-2'/>
				
				سبد خرید ({productsCount})</Button>
			</NavBarBs.Collapse>
		</NavBarBs>
		<Modal show={showModal}
		onHide={handleCloseModal }
		contentClassName='card-bg text-light'
		dir="rtl"
		
		> 
		<Modal.Header closeButton closeVariant='white'>
		<Modal.Title >سبد خرید </Modal.Title>
		</Modal.Header>
		<Modal.Body >
			{
				productsCount > 0 ? (

					<>
					<h3>سبد خرید</h3>
				{cart.items.map((item)=>(
						<CartItems
						key={item.id}
						id={item.id}
						quantity={item.quantity}
						></CartItems>

				))}
				</>) : 
					
					(
					<h3 className='text-light'>سبد خرید شما خالی میباشد</h3>
				)
			}


		</Modal.Body>
		<Modal.Footer>
		 <strong className='text-light'>مبلغ قابل پرداخت : </strong>{cart.getTotalAmount()} <span className='text-success'>$</span>
		<Button 
		onClick={()=>{
			checkout
		}}
		
		variant='btn btn-outline-success'
		className='text-light'
		>
		پرداخت
		
		</Button>
		</Modal.Footer>
		</Modal>
		</>
	);
}
export default NavBar;
