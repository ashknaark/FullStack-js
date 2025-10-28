const productList = [
	{
		id: '1',
		title: 'samsung',
		price: 199,
		image: '/images/product.jpg',
	},
	{
		id: '2',
		title: 'swatch',
		price: 330,
		image: '/images/OIP.jpg',
	},

	{
		id: '3',
		title: 'pefume',
		price: 462,
		image: '/images/OIP.webp',
	},
	{
		id: '4',
		title: 'Sony TV',
		price: 778,
		image: '/images/th.webp',
	},
];

const getProductData =(id)=>{
     let productData =   productList.find((item) => item.id ===id);
     return productData
}
export {productList , getProductData}