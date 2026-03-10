function Product(props) {
    let {name,price,brand,description,image} = props.product;
    
    return(
        <div className="font-serif text-xs bg-gradient-to-t from-black via-[#3e2d60] to-black
                p-3 m-1 flex flex-col 
                text-center 
                w-60 h-100
                rounded-md">
            <img src={image} alt="{name}" className="w-full h-40 object-cover rounded-sm mb-2" />
            <p className="text-[20px] font-bold text-amber-400 mb-2">{name}</p>
            <p className="text-[16px] font-sans mb-3">{brand}</p>
            <p className="text-[12px] font-sans mb-2">{description}</p>
            <p className="text-[17px] font-extrabold mb-2 text-amber-400">{price} Rs</p>
            <button className="bg-fuchsia-300 text-black text-shadow-2xs
                                w-fit m-auto p-2 
                                rounded-sm border-2
                                font-serif text-sm bold
                                "
            >Add To Cart</button>
        </div>
    )
}

export default Product;