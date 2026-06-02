import { useCartStore } from "../stores/useCartStore";

const FeaturedProducts = ({ featuredProducts }) => {
	const { addToCart } = useCartStore();

	const placeholderImage = "https://via.placeholder.com/600x400?text=Product+Image";

	return (
		<div className='py-12'>
			<div className='container mx-auto px-4'>
				<div className='flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8'>
					<div>
						<h2 className='text-5xl sm:text-6xl font-bold text-emerald-400'>Featured Deals</h2>
						<p className='mt-3 max-w-2xl text-gray-300'>Shop top trending products with fast checkout and add-to-cart buttons directly from the homepage.</p>
					</div>
					<div>
						<button className='rounded-full bg-white bg-opacity-10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-opacity-20'>See all products</button>
					</div>
				</div>

				{featuredProducts?.length === 0 ? (
					<div className='rounded-3xl border border-emerald-500/20 bg-white/5 p-12 text-center text-gray-300'>
						No featured products available yet.
					</div>
				) : (
					<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
						{featuredProducts.map((product) => (
							<div key={product._id} className='group overflow-hidden rounded-3xl border border-emerald-500/20 bg-white/5 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl'>
								<div className='relative overflow-hidden bg-gray-900'>
									<img
										className='h-64 w-full object-cover transition duration-500 group-hover:scale-105'
										src={product.images?.[0] || product.image || placeholderImage}
										alt={product.name}
										loading='lazy'
									/>
									<div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-6 text-white'>
										<p className='text-sm uppercase tracking-[0.2em] text-emerald-300'>{product.category || "New"}</p>
										<h3 className='mt-2 text-xl font-semibold'>{product.name}</h3>
									</div>
								</div>
								<div className='space-y-4 p-5'>
									<p className='text-gray-300 line-clamp-2'>{product.description || "A premium product with high quality and excellent value."}</p>
									<div className='flex items-center justify-between'>
										<span className='text-2xl font-bold text-emerald-400'>${Number(product.price).toFixed(2)}</span>
										<span className='rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200'>Buy now</span>
									</div>
									<button
										onClick={() => addToCart(product)}
										className='w-full rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400'
									>
										Add to Cart
									</button>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
};
export default FeaturedProducts;
