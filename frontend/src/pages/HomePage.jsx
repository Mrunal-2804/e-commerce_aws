import { useEffect } from "react";
import CategoryItem from "../components/CategoryItem";
import { useProductStore } from "../stores/useProductStore";
import FeaturedProducts from "../components/FeaturedProducts";

const categories = [
	{
		href: "/jeans",
		name: "Jeans",
		imageUrl:
			"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
	},
	{
		href: "/t-shirts",
		name: "T-shirts",
		imageUrl:
			"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
	},
	{
		href: "/shoes",
		name: "Shoes",
		imageUrl:
			"https://images.unsplash.com/photo-1515548212780-8d45cf005cdc?auto=format&fit=crop&w=800&q=80",
	},
	{
		href: "/glasses",
		name: "Accessories",
		imageUrl:
			"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
	},
	{
		href: "/jackets",
		name: "Jackets",
		imageUrl:
			"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
	},
	{
		href: "/dresses",
		name: "Dresses",
		imageUrl:
			"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
	},
	{
		href: "/bags",
		name: "Bags",
		imageUrl:
			"https://images.unsplash.com/photo-1495121605193-b116b5b9c5d9?auto=format&fit=crop&w=800&q=80",
	},
];

const facilities = [
	{
		title: "Free Shipping",
		description: "Enjoy free delivery on all orders above $50.",
		symbol: "🚚",
	},
	{
		title: "Easy Returns",
		description: "Hassle-free 30-day exchanges and returns.",
		symbol: "🔄",
	},
	{
		title: "24/7 Support",
		description: "Live customer support anytime you need help.",
		symbol: "💬",
	},
	{
		title: "Secure Checkout",
		description: "Protected payments with trusted payment methods.",
		symbol: "🔒",
	},
];

const HomePage = () => {
	const { fetchFeaturedProducts, products, isLoading } = useProductStore();

	useEffect(() => {
		fetchFeaturedProducts();
	}, [fetchFeaturedProducts]);

	return (
		<div className='relative min-h-screen text-white overflow-hidden'>
			<div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
				<h1 className='text-center text-5xl sm:text-6xl font-bold text-emerald-400 mb-4'>
					Explore Our Categories
				</h1>
				<p className='text-center text-xl text-gray-300 mb-12'>
					Discover the latest trends in eco-friendly fashion
				</p>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
					{categories.map((category) => (
						<CategoryItem category={category} key={category.name} />
					))}
				</div>

				<div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-12 mb-16'>
					{facilities.map((facility) => (
						<div key={facility.title} className='rounded-3xl border border-emerald-500/15 bg-white/5 p-6 text-center'>
							<div className='text-4xl'>{facility.symbol}</div>
							<h3 className='mt-4 text-xl font-semibold text-white'>{facility.title}</h3>
							<p className='mt-2 text-sm text-gray-300'>{facility.description}</p>
						</div>
					))}
				</div>

				{!isLoading && products.length > 0 && <FeaturedProducts featuredProducts={products} />}
			</div>
		</div>
	);
};
export default HomePage;
