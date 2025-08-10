let products = [
    {name:"Zapato Nike", price:150, quantity: 50, image:"https://static.nike.com/a/images/f_auto,cs_srgb/w_1536,c_limit/g1ljiszo4qhthfpluzbt/nike-joyride.jpg"},
    {name:"Zapato Adidas", price:200, quantity: 50, image:"https://i.pinimg.com/originals/55/81/b3/5581b3e45455deb6f8df0749362e4e20.jpg"},
    {name:"Zapato Air Jordan", price:300, quantity: 50, image:"https://i.pinimg.com/736x/f4/f2/80/f4f280229839c692cb04e200ce1f4427.jpg"},
    {name:"Gorra Nike", price:50, quantity: 50, image:"https://i.pinimg.com/736x/8a/86/5f/8a865f2f03e56e426c249bf617c86bec.jpg"},
    {name:"Gorra Adidas", price:70, quantity: 50, image:"https://www.stockcenter.com.ar/on/demandware.static/-/Sites-365-dabra-catalog/default/dwe0815720/products/AD_GE1162/AD_GE1162-2.JPG"},
    {name:"Traje de baño Mujer Nike", price:100, quantity: 50, image:"https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/5810f95f-37a3-4b50-9a6c-b8ca5ba86598/RACERBACK+ONE+PIECE.png"},
    {name:"Traje de baño Adidas", price:100, quantity: 50, image:"https://m.media-amazon.com/images/I/81TCwZXEKhL._UY1000_.jpg"},
    {name:"Toalla Harley Davidson", price:400, quantity: 50, image:"https://m.media-amazon.com/images/I/61cyNHTLuZL._UF894,1000_QL80_.jpg"},
];

const cart = [];

const storeID = document.getElementById("store");
const cartItemsEl = document.getElementById("cartItems");
const totalEl = document.getElementById("total");
const addProductForm = document.getElementById("addNewProductSubmit");

addProductForm.addEventListener("click", addProduct);


function renderStore(){
    storeID.innerHTML="";
    products.forEach((product, index) => {
        const productDiv = document.createElement("div");
        productDiv.className = "product";
        productDiv.innerHTML = `<h4>${product.name}</h4><p><img src="${product.image}" alt="Photo ${product.name}"/></p><p>Cantidad: ${product.quantity} &nbsp; &nbsp;Precio: $${product.price}</p>`;

        const button = document.createElement("button");
        button.textContent = "Agregar al carrito";
        button.onclick = () => addToCart(index);
        productDiv.appendChild(button)
        storeID.appendChild(productDiv);
    })
}

function addProduct(){
    const product_name = document.getElementById("product_name").value;
    const product_price = document.getElementById("product_price").value;
    const product_quantity = document.getElementById("product_quantity").value;
    const product_image = document.getElementById("product_image").value;


    if(product_name.length > 0 && product_price > 0 && product_quantity > 0){
        products.push({
            name: product_name,
            price: product_price,
            quantity: product_quantity,
            image: product_image
        });
        renderStore();
    } else {
        alert("Error en los datos del formulario");
    }
}

function addToCart(index) {
    const product = products[index];
    const found = cart.find(item => item.name === product.name);

    if(product.quantity > 0){
        if(found){
            found.quantity++;
            product.quantity--;
        }else{
            cart.push({...product, quantity:1});
            product.quantity--;
        }
    }else{
        alert("La cantidad esta en 0 no se puede agregar mas producto");
    }

    renderStore();

    renderCart();
   
}

function renderCart(){
    cartItemsEl.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} x${item.quantity} = $${item.price * item.quantity}`;
        cartItemsEl.appendChild(li);
        total += item.price * item.quantity;

        const button = document.createElement("button");
        button.textContent = "Remover del carrito";
        button.onclick = () => removeFromCart(index);
        li.appendChild(button)
        cartItemsEl.appendChild(li)
        
    });
    totalEl.textContent = `Total: $${total}`;
}

function removeFromCart(index){
    const item = cart[index];
    const product = products.find(p => p.name === item.name);
    if (product) {
        product.quantity += item.quantity;
    }
    cart.splice(index, 1);
    renderStore();
    renderCart(); 
}

renderStore();