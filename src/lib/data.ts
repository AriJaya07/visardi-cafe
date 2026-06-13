export const cafe = {
	name: 'Visardi Cafe',
	city: 'Rock Springs, Wyoming',
	phone: '+1 307-371-0359',
	phoneHref: 'tel:+13073710359',
	address: '535 N Front St, Rock Springs, WY 82901',
	mapsHref: 'https://www.google.com/maps/search/?api=1&query=535+N+Front+St,+Rock+Springs,+WY+82901',
	mapEmbed:
		'https://www.google.com/maps?q=535+N+Front+St,+Rock+Springs,+WY+82901&output=embed',
	facebook: 'https://www.facebook.com/',
	rating: '5.0',
	reviewCount: 24,
	priceRange: '$10–20'
};

export type Signature = { name: string; desc: string; tone: string };

export const signatures: Signature[] = [
	{
		name: 'Breakfast Torta',
		desc: 'Warm pressed roll loaded with eggs, beans & savory fillings — the dish reviewers come back for.',
		tone: 'linear-gradient(135deg,#c98a5b,#9c5f3a)'
	},
	{
		name: 'Crepes',
		desc: 'Thin, tender crepes folded around sweet or savory fillings. "Highly recommend the crepes 😁"',
		tone: 'linear-gradient(135deg,#e0b27a,#bb7b46)'
	},
	{
		name: 'Fancy Hot Chocolate',
		desc: 'Rich hot chocolate served with a little ceremony — cozy in a cup.',
		tone: 'linear-gradient(135deg,#7a4a32,#4a2c1d)'
	},
	{
		name: 'Hibiscus Agua Fresca',
		desc: 'Bright, refreshing house-made hibiscus water with a berry-red glow.',
		tone: 'linear-gradient(135deg,#c43b53,#8e1830)'
	}
];

export type MenuItem = { name: string; desc: string; price: string };
export type MenuCategory = { title: string; items: MenuItem[] };

export const menu: MenuCategory[] = [
	{
		title: 'Breakfast & Brunch',
		items: [
			{ name: 'Breakfast Torta', desc: 'Eggs, beans, avocado & fillings on a pressed roll', price: '$11' },
			{ name: 'Classic Eggs Plate', desc: 'Two eggs your way with toast & potatoes', price: '$10' },
			{ name: 'Breakfast Bagel', desc: 'Fresh bagel, egg, cheese & choice of meat', price: '$9' }
		]
	},
	{
		title: 'Sandwiches & Bagels',
		items: [
			{ name: 'Café Sandwich', desc: 'House sandwich on fresh-baked bread', price: '$12' },
			{ name: 'Toasted Bagel', desc: 'Fresh bagel with cream cheese or butter', price: '$5' },
			{ name: 'Veggie Melt', desc: 'Grilled veggies & melted cheese', price: '$11' }
		]
	},
	{
		title: 'Sweets & Crepes',
		items: [
			{ name: 'Sweet Crepe', desc: 'Folded crepe with fruit, chocolate or jam', price: '$9' },
			{ name: 'Savory Crepe', desc: 'Egg, ham & cheese in a tender crepe', price: '$11' },
			{ name: 'Pastry of the Day', desc: 'Ask our staff what just came out', price: '$4' }
		]
	},
	{
		title: 'Drinks',
		items: [
			{ name: 'Fancy Hot Chocolate', desc: 'Rich cocoa, served with care', price: '$5' },
			{ name: 'Hibiscus Agua Fresca', desc: 'House-made, bright & refreshing', price: '$4' },
			{ name: 'Espresso & Latte', desc: 'Pulled fresh, hot or iced', price: '$4' }
		]
	}
];

export type Review = { quote: string; author: string };

export const reviews: Review[] = [
	{ quote: 'Highly recommend the crepes 😁', author: 'Local guest' },
	{ quote: 'Great flavor and filling — you can taste the care.', author: 'Verified review' },
	{ quote: 'Cute, friendly spot. The staff make you feel at home.', author: 'Rock Springs regular' }
];

export type Day = { day: string; hours: string };

export const hours: Day[] = [
	{ day: 'Monday', hours: '9:00 AM – 5:00 PM' },
	{ day: 'Tuesday', hours: '9:00 AM – 5:00 PM' },
	{ day: 'Wednesday', hours: '9:00 AM – 5:00 PM' },
	{ day: 'Thursday', hours: '9:00 AM – 5:00 PM' },
	{ day: 'Friday', hours: '9:00 AM – 6:00 PM' },
	{ day: 'Saturday', hours: '9:00 AM – 6:00 PM' },
	{ day: 'Sunday', hours: '9:00 AM – 3:00 PM' }
];
