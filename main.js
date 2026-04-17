
const h2 = document.getElementById("total");
const list = document.getElementById("list-product");
const pagination = document.getElementById("pagination");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const search = document.getElementById("search");
const sort=document.getElementById("sortBy");
const detail=document.getElementById("detail");
const cards=document.getElementById("cards");
let tong = 0;
let gioihan = 0;
let params = {
    q: "",
    select: "",
    skip: 0,
    sortBy: "",
    order: "",
} // biến toan cục có thể thay đổi ở mọi nơi nên đây chỉ là giá trị ban đầu (can change at everywhere) thay đổi ở mọi nơi

let numberGlobal = 1;
const loadProductsData = (params) => {
    const { q, select, skip, sortBy, order } = params;
    fetch(`https://dummyjson.com/products/search?q=${q}&limit=10&select=${select}&skip=${skip}&sortBy=${sortBy}&order=${order}`)
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            const { products, limit, skip, total } = data;
            tong = total;
            gioihan = limit;
            renderProducts(products);
            h2.innerText = `Total: ${total}`;


            renderPagination(total, limit, numberGlobal);
        })
        .catch((error) => console.log(error))
}



loadProductsData(params);

const renderProducts = (products = []) => {
    list.innerHTML = products.map((itemO) => {
        const { title, thumbnail, price, brand } = itemO;
        return `
    <div class="card" id="cards" onclick="handleDetail(${itemO.id})">
            <img src="${thumbnail}" alt="anhofItem">
            <div class="contents">
             <h3>${title}</h3>
             <span>Brand: ${brand}</span>
             <span>Price: ${price}</span>
            </div>
        </div>
    `;
    }).join(""); /*Nhớ là phải join cho nó thành một String chứa các thẻ HTML, tại vì hàm map nó trả về mảng mới newArray chứa các phần tử là các thẻ HTML */

}

/* Pagination */

const renderPagination = (total, limit, defaults) => {
    console.log(total, limit, defaults);
    let numberOfPage = Math.ceil(total / 10); // chia hardcode cho 10 vì limit trả về không phải lúc nào cũng 10 mà trang cuối là 4 nên nếu / limit thì sai logic ở cuối
    let numbers = [];

    for (let i = 1; i <= numberOfPage; i++) {
        numbers = [...numbers, i];
    }

    console.log(numbers);
    pagination.innerHTML = numbers.map((currentValue) => {
        return `
    <button class="${defaults === currentValue ? "classA" : ``}" onclick="handlePagination(${total},${limit},${currentValue})">${currentValue}</button> `/*Nên để trong dấu nháy kép giá trị của thuộc tính thì an toàn hơn
                                                                                                                                            Khi click-->Web APIs sẽ có trách nhiệm bắt sự kiện---> đem callback vào Macrotask Queue --> Khi callstack rỗng
                                                                                                                                            -->đem callback từ Macrotask queue vào callstack--> thực thi callback function.
    */

    }).join("");

    if (defaults === 1) {
        prev.disabled = true;
        next.disabled = false;
    } else if (defaults === numberOfPage) {
        prev.disabled = false;
        next.disabled = true;
    } else {
        next.disabled = false;
        prev.disabled = false;
    }

    if (numbers.length === 1) {
        next.disabled = true;
        prev.disabled = true;
    }


}

const handlePagination = (total, limit, number) => {
    const skip = (number - 1) * 10;
    params = {
        ...params,
        skip,
    }
    numberGlobal = number;
    loadProductsData(params);


}


const handlePrev = () => {
    console.log(numberGlobal);
    const skip = (numberGlobal - 2) * 10;
    console.log(skip, "prev");
    params = {
        ...params,
        skip,
    }
    numberGlobal = numberGlobal - 1;
    loadProductsData(params);

}
const handleNext = () => {
    const skip = numberGlobal * 10;
    params = {
        ...params,
        skip,
    }
    numberGlobal = numberGlobal + 1;
    loadProductsData(params);
}
const handleSearch = () => {
    let a=sort.value;
    let arr=a.split(",");

    params = {
        ...params,
        q: search.value,
        skip: 0,
        sortBy: arr[0],
        order: arr[1],
    }
    loadProductsData(params);
    numberGlobal = 1;
}


const handleDetail = (id) => {
    

    fetch(`https://dummyjson.com/products/${id}`)
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            console.log(data);

            const {
                title,
                thumbnail,
                description,
                brand,
                category,
                price,
                rating,
                stock
            } = data;

            detail.innerHTML = `
                
                    <button onclick="closeDetail()" class="close-btn">X</button>

                    <img src="${thumbnail}" alt="${title}">

                    <div>
                    <h2>${title}</h2>

                    <p><b>Brand:</b> ${brand}</p>
                    <p><b>Category:</b> ${category}</p>
                    <p><b>Price:</b> $${price}</p>
                    <p><b>Rating:</b> ${rating} ⭐</p>
                    <p><b>Stock:</b> ${stock}</p>

                    <p class="desc">${description}</p>
                    </div>
               
            `;
             detail.style.display = "flex";
        });
       
};
const closeDetail=()=>{
detail.style.display="none";
}

