



function createProduct(name, price, code) {
    return {
        name: name || "Brak nazwy",
        description: "",
        price: price || 0,
        code: code || Date.now(),
        available: true,
        stock: 0,
        rating: 0,
        opinions: 0,
        category: null,
        preferredVariant: undefined,
        tags: [],
        statuses: []
    };
}


function updateAvailability(product, isAvailable) {
    product.available = isAvailable;
}


function setCategory(product, category) {
    product.category = category;
}

function addTag(product, tag) {
    if (!product.tags.includes(tag)) product.tags.push(tag);
}


function addOpinion(product, newRating) {
    product.opinions++;
    product.rating = ((product.rating * (product.opinions - 1)) + newRating) / product.opinions;
}




let prod = createProduct("Kubek", 29.99, 101);


setCategory(prod, "Kuchnia");


addTag(prod, "bestseller");


addOpinion(prod, 5);
addOpinion(prod, 4);

updateAvailability(prod, false);

console.log(prod);

