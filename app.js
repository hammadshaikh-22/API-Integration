products = document.getElementById("products")

function getProduct() {


    let config = {
        method: 'get',
        maxBodyLength: Infinity,
        url: 'https://fakestoreapi.com/products',
        headers: {}
    };

    axios.request(config)
        .then((response) => {
            console.log((response.data));
            for(var i = 0 ;i<response.data.length ; i++){
                console.log(response.data[i])
                products.innerHTML += `
                <div class = "col col-lg-3 col-md-3 col-sm-6">
                <div class="card" style="width: 18rem; height: 500px;">
  <img src="${response.data[i]['image']}" class="card-img-top" alt="..." style = "height: 300px">
  <div class="card-body">
    <h5 class="card-title">${response.data[i]["title"]}</h5>
    <p class="card-text">${response.data[i]["description"]}</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
                </div>
                `

            }
        })
        .catch((error) => {
            console.log(error);
        });

}
getProduct()