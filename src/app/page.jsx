import Image from "next/image";
import React from "react";

const Home = async () => {
	const products = await fetch("https://dummyjson.com/products?limit=190")
		.then((response) => response.json())
		.then((data) => data.products);
	return (
		<div>
			<h1>Home page</h1>
			<p>
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore quam
				ipsa vero! Amet, aut porro sed placeat corrupti magni exercitationem
				laborum dolor sit eius quam tempora minus quae earum quis?
			</p>

			<ul>
				{products.map((product) => (
					<li key={product.id}>
						<h2>{product.title}</h2>
						<Image
							src={product.thumbnail}
							alt={product.title}
							width={200}
							height={200}
						/>
					</li>
				))}
			</ul>
		</div>
	);
};

export default Home;
