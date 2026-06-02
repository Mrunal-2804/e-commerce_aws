import { useState } from "react";
import toast from "react-hot-toast";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";

const ProductCard = ({ product }) => {
	const { user } = useUserStore();
	const { addToCart } = useCartStore();
	const placeholderImage = "https://via.placeholder.com/600x400?text=Product+Image";
	const images = product.images?.length > 0 ? product.images : [product.image || placeholderImage];
	const [activeImageIndex, setActiveImageIndex] = useState(0);

	const handleAddToCart = () => {
		if (!user) {
			toast.error("Please login to add products to cart", { id: "login" });
			return;
		}

		addToCart(product);
	};

	return (
		<div className='flex w-full relative flex-col overflow-hidden rounded-lg border border-gray-700 shadow-lg bg-gray-950'>
			<div className='relative mx-3 mt-3 flex h-60 overflow-hidden rounded-xl'>
				<img
					className='object-cover w-full'
					src={images[activeImageIndex]}
					alt={`${product.name} image ${activeImageIndex + 1}`}
				/>
				<div className='absolute inset-0 bg-black bg-opacity-25' />
			</div>

			{images.length > 1 && (
				<div className='mt-2 flex items-center justify-center gap-2 px-3'>
					{images.map((img, index) => (
						<button
							key={img + index}
							onClick={() => setActiveImageIndex(index)}
							className={`h-12 w-12 overflow-hidden rounded-xl border transition duration-200 ${
							index === activeImageIndex ? "border-emerald-400" : "border-transparent"
						}`}
						>
							<img className='h-full w-full object-cover' src={img} alt={`${product.name} thumbnail ${index + 1}`} />
						</button>
					))}
				</div>
			)}

			<div className='mt-4 px-5 pb-5'>
				<h5 className='text-xl font-semibold tracking-tight text-white'>{product.name}</h5>
				<p className='text-sm text-gray-400 line-clamp-2'>{product.description}</p>
				<div className='mt-3 mb-5 flex items-center justify-between'>
					<p>
						<span className='text-3xl font-bold text-emerald-400'>${Number(product.price).toFixed(2)}</span>
					</p>
					<span className='rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200'>
						{product.category || "New"}
					</span>
				</div>
				<button
					type='button'
					onClick={handleAddToCart}
					className='flex w-full items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-300'
				>
					Add to cart
				</button>
			</div>
		</div>
	);
};
export default ProductCard;
