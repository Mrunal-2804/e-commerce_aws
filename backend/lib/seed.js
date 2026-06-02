import User from "../models/user.model.js";
import Product from "../models/product.model.js";

const sampleProducts = [
	{
		name: "Emerald Hoodie",
		description: "Soft, premium hoodie with stretch and modern cut.",
		price: 49.99,
		image:
			"https://images.unsplash.com/photo-1602810312867-33f90be40500?auto=format&fit=crop&w=800&q=80",
		category: "Hoodies",
		isFeatured: true,
	},
	{
		name: "Charcoal Zip Hoodie",
		description: "Smooth fleece hoodie with two-way zipper and hand pockets.",
		price: 54.99,
		image:
			"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
		category: "Hoodies",
		isFeatured: false,
	},
	{
		name: "Camo Pullover Hoodie",
		description: "Lightweight camo hoodie built for layering and street style.",
		price: 52.99,
		image:
			"https://images.unsplash.com/photo-1574946886770-df6a03b1a99f?auto=format&fit=crop&w=800&q=80",
		category: "Hoodies",
		isFeatured: false,
	},
	{
		name: "Classic Jeans",
		description: "Slim-fit denim made for everyday wear.",
		price: 59.99,
		image:
			"https://images.unsplash.com/photo-1503342394128-c491b9b2c3e7?auto=format&fit=crop&w=800&q=80",
		category: "Jeans",
		isFeatured: true,
	},
	{
		name: "Distressed Denim",
		description: "Modern distressed jeans with stretch for comfort.",
		price: 64.99,
		image:
			"https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80",
		category: "Jeans",
		isFeatured: false,
	},
	{
		name: "Relaxed Bootcut Jeans",
		description: "Relaxed fit jeans with classic bootcut leg and soft denim.",
		price: 69.99,
		image:
			"https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=800&q=80",
		category: "Jeans",
		isFeatured: false,
	},
	{
		name: "Aviator Sunglasses",
		description: "Iconic sunglasses with UV protection and lightweight frame.",
		price: 29.99,
		image:
			"https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
		category: "Glasses",
		isFeatured: true,
	},
	{
		name: "Clear Frame Glasses",
		description: "Minimalist glasses frame for everyday wear.",
		price: 39.99,
		image:
			"https://images.unsplash.com/photo-1520708419543-3e9f76fe1d03?auto=format&fit=crop&w=800&q=80",
		category: "Glasses",
		isFeatured: false,
	},
	{
		name: "Round Retro Glasses",
		description: "Stylish round frame glasses for a vintage look.",
		price: 44.99,
		image:
			"https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=80",
		category: "Glasses",
		isFeatured: false,
	},
	{
		name: "Running Sneakers",
		description: "Performance shoes built for speed and comfort.",
		price: 74.99,
		image:
			"https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=800&q=80",
		category: "Shoes",
		isFeatured: true,
	},
	{
		name: "Retro Runners",
		description: "Retro-styled running shoes with cushioned soles.",
		price: 68.99,
		image:
			"https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80",
		category: "Shoes",
		isFeatured: false,
	},
	{
		name: "Leather Ankle Boots",
		description: "Durable leather boots with a sleek minimalist design.",
		price: 99.99,
		image:
			"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
		category: "Shoes",
		isFeatured: false,
	},
	{
		name: "Floral Summer Dress",
		description: "Lightweight dress perfect for warm days and evening outings.",
		price: 69.99,
		image:
			"https://images.unsplash.com/photo-1520974680869-1eea5e7c124d?auto=format&fit=crop&w=800&q=80",
		category: "Dresses",
		isFeatured: true,
	},
	{
		name: "Velvet Wrap Dress",
		description: "Soft velvet wrap dress with a flattering silhouette.",
		price: 84.99,
		image:
			"https://images.unsplash.com/photo-1512434331550-1dfbb1b4c32a?auto=format&fit=crop&w=800&q=80",
		category: "Dresses",
		isFeatured: false,
	},
	{
		name: "Linen Shirt Dress",
		description: "Breathable linen dress designed for warm weather.",
		price: 72.99,
		image:
			"https://images.unsplash.com/photo-1530828447998-0f28a1b4810c?auto=format&fit=crop&w=800&q=80",
		category: "Dresses",
		isFeatured: false,
	},
	{
		name: "Leather Moto Jacket",
		description: "Crisp leather jacket with modern hardware and a tailored fit.",
		price: 129.99,
		image:
			"https://images.unsplash.com/photo-1477461635640-6b2f4bc0d855?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1477461635640-6b2f4bc0d855?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?auto=format&fit=crop&w=800&q=80",
		],
		category: "Jackets",
		isFeatured: true,
	},
	{
		name: "Quilted Bomber Jacket",
		description: "Lightweight bomber jacket with diamond quilting and soft lining.",
		price: 99.99,
		image:
			"https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1496317888412-21a9bd23c6b6?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1602810312867-33f90be40500?auto=format&fit=crop&w=800&q=80",
		],
		category: "Jackets",
		isFeatured: false,
	},
	{
		name: "Denim Trucker Jacket",
		description: "Classic trucker jacket crafted from rigid denim.",
		price: 79.99,
		image:
			"https://images.unsplash.com/photo-1495121605193-b116b5b9c5d9?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1495121605193-b116b5b9c5d9?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
		],
		category: "Jackets",
		isFeatured: false,
	},
	{
		name: "Wool Peacoat",
		description: "Warm wool peacoat with a double-breasted front.",
		price: 149.99,
		image:
			"https://images.unsplash.com/photo-1496317888412-21a9bd23c6b6?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1496317888412-21a9bd23c6b6?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1512434331550-1dfbb1b4c32a?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80",
		],
		category: "Jackets",
		isFeatured: false,
	},
	{
		name: "Graphic Tee",
		description: "Soft cotton t-shirt with a modern graphic print.",
		price: 24.99,
		image:
			"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80",
		category: "T-Shirts",
		isFeatured: false,
	},
	{
		name: "Vintage Band Tee",
		description: "Retro band tee with a worn-in feel.",
		price: 27.99,
		image:
			"https://images.unsplash.com/photo-1504840419476-0cbd6ec35b3c?auto=format&fit=crop&w=800&q=80",
		category: "T-Shirts",
		isFeatured: false,
	},
	{
		name: "Stripe Crew Tee",
		description: "Lightweight crew neck tee with subtle stripes.",
		price: 22.99,
		image:
			"https://images.unsplash.com/photo-1465184308628-0fced63f338b?auto=format&fit=crop&w=800&q=80",
		category: "T-Shirts",
		isFeatured: false,
	},
	{
		name: "Leather Tote Bag",
		description: "Everyday leather tote with roomy interior and polished finish.",
		price: 64.99,
		image:
			"https://images.unsplash.com/photo-1480938142450-a0a4ae53810a?auto=format&fit=crop&w=800&q=80",
		category: "Bags",
		isFeatured: false,
	},
	{
		name: "Nylon Backpack",
		description: "Tech-ready backpack with laptop compartment and water resistant nylon.",
		price: 54.99,
		image:
			"https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=800&q=80",
		category: "Bags",
		isFeatured: false,
	},
	{
		name: "Crossbody Satchel",
		description: "Compact crossbody bag with adjustable strap and inner pockets.",
		price: 49.99,
		image:
			"https://images.unsplash.com/photo-1505250465900-8f6bbe6e7a25?auto=format&fit=crop&w=800&q=80",
		category: "Bags",
		isFeatured: false,
	},
	{
		name: "Weekender Duffel",
		description: "Spacious duffel bag for weekend travel and gym essentials.",
		price: 88.99,
		image:
			"https://images.unsplash.com/photo-1505260836436-566e1a2fcdfb?auto=format&fit=crop&w=800&q=80",
		category: "Bags",
		isFeatured: false,
	},
	{
		name: "Cargo Pants",
		description: "Utility-inspired pants with pockets, comfort stretch and style.",
		price: 52.99,
		image:
			"https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=800&q=80",
		category: "Pants",
		isFeatured: true,
	},
	{
		name: "Linen Trousers",
		description: "Relaxed linen trousers perfect for summer days.",
		price: 57.99,
		image:
			"https://images.unsplash.com/photo-1496147119045-4dbddd70add4?auto=format&fit=crop&w=800&q=80",
		category: "Pants",
		isFeatured: false,
	},
	{
		name: "Jogger Pants",
		description: "Comfort joggers with tapered fit and soft cotton blend.",
		price: 45.99,
		image:
			"https://images.unsplash.com/photo-1475184956610-8b431f0dfd42?auto=format&fit=crop&w=800&q=80",
		category: "Pants",
		isFeatured: false,
	},
	{
		name: "Tailored Suit Jacket",
		description: "Comfortable suit jacket with sharp tailoring for office or events.",
		price: 139.99,
		image:
			"https://images.unsplash.com/photo-1483993187473-6d8f6d7f6f2b?auto=format&fit=crop&w=800&q=80",
		category: "Suits",
		isFeatured: false,
	},
	{
		name: "Slim Fit Suit Pants",
		description: "Refined suit pants crafted for a polished look.",
		price: 79.99,
		image:
			"https://images.unsplash.com/photo-1496481057658-9807618b3a35?auto=format&fit=crop&w=800&q=80",
		category: "Suits",
		isFeatured: false,
	},
	{
		name: "Executive Business Suit",
		description: "Luxury suit set made to look crisp from boardroom to evening.",
		price: 179.99,
		image:
			"https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=800&q=80",
		category: "Suits",
		isFeatured: false,
	},
];

export const seedDatabase = async () => {
	try {
		const productCount = await Product.countDocuments();
		if (productCount === 0) {
			await Product.create(sampleProducts);
			console.log("Seeded sample products.");
		}

		const adminEmail = "admin@example.com";
		const userEmail = "user@example.com";

		const existingAdmin = await User.findOne({ email: adminEmail });
		if (!existingAdmin) {
			await User.create({
				name: "Admin User",
				email: adminEmail,
				password: "admin123",
				role: "admin",
			});
			console.log("Seeded admin user: admin@example.com / admin123");
		}

		const existingCustomer = await User.findOne({ email: userEmail });
		if (!existingCustomer) {
			await User.create({
				name: "Regular User",
				email: userEmail,
				password: "user1234",
				role: "customer",
			});
			console.log("Seeded customer user: user@example.com / user1234");
		}
	} catch (error) {
		console.error("Error seeding database:", error.message);
	}
};
