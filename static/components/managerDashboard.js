const managerDashboard = {
    template: `<div>
    <div class="container">
    <div class="card text-center">
    <h3>Manager's Dashboard</h3>
    </div>
    <div class="row">
        <div class="col-sm-4">
            <div class="card">
            <button @click="export_product"class="btn btn-outline-success">Export CSV</button>
            <router-link to="/newCategoryRequest" class="btn btn-outline-success">Add Category Request</router-link>
            </div>
        </div>
        <div class="col-sm-4">
        <div class="search-container">
            <div>
                <input type="text" class="form-control"  v-model="searchKeyword" @input="searchProducts" placeholder="Search"
                    autocomplete="off">
            </div>
        </div>
                <button  @click="searchProducts" class="btn btn-outline-success">Search</button>
        </div>
        <div class="col-sm-4">
            <div class="card">
            <router-link to="/summary" class="btn btn-outline-success">Summary</router-link>
            </div>
        </div>
    </div>
  </div>
            <div class="m-3" v-if="isSearch">
            <button @click="closeSearch" class="close-btn">X</button>

            <div class="row" v-if="searchedProducts.length > 0">
                  <div class="col-md-4 " v-for="product in searchedProducts" :key="product.id">
                    <div class="card mb-3">
                      <div class="card-body">
                      <h5 class="card-title">{{ product.name }}</h5>
                      <p class="card-text">Price: {{ product.price_per_unit }} per {{ product.unit }}</p>
                      <p class="card-text">Expiry Date: {{ product.expiry_date }}</p>
                      <p class="card-text">Stock: {{ product.stock }}</p>
                      <div>
                        <router-link :to="'/updateProduct/' + product.id" class="btn btn-outline-info">Update</router-link>
                        <button @click="confirmProductDelete(category.id, product.id)" class="btn btn-outline-danger">Delete</button>
                      </div>
                      </div>
                    </div>
                  </div>
            </div>
                <div v-else >No match found</div>
            </div>
  

  <div class="container mt-4" v-else-if="originalCategories.length">
    <div class="border" v-for="category in originalCategories" :key="category.id">
      <!-- Category Name -->
      <div class="text-center shadow border border-2">
      <h3 class="text-center">{{ category.name }}</h3>
      <router-link :to="'/newproduct/' + category.id" class="mx-3 btn btn-outline-success">Add Product</router-link>
      <button @click="deleteCategoryRequest(category.id)"class="btn btn-outline-danger">Delete</button>
      <router-link :to="'/updateCategoryRequest/' + category.id " class="btn btn-outline-info">Update</router-link>
      </div>
      <div class="row">
        <div v-for="product in category.products" :key="product.id" class="col-md-4">
          <!-- Product Card -->
          <div class="card mb-3 shadow">
            <div class="card-body">
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text">Price: {{ product.price_per_unit }} per {{ product.unit }}</p>
              <p class="card-text">Expiry Date: {{ product.expiry_date }}</p>
              <p class="card-text">Stock: {{ product.stock }}</p>
              <div>
              <router-link :to="/updateProduct/+(product.id)"class="btn btn-outline-info">Update</router-link>
                <button @click="confirmProductDelete(category.id,product.id)"class="btn btn-outline-danger">delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="text-center" v-else>
  <p>no category found create new one</p>
  <router-link to="/cart" class="btn btn-outline-success">Add Category</router-link>
  </div>
</div>
`,

data() {
return {
originalCategories: [],
searchedProducts: [],
originalProducts: [],
searchKeyword: "",
token: "",
isSearch: false,
newCategoryRequestData:{
  name:'',
  category_id:null,
  request_type:'Delete',
},
};
},
computed: {
tkn() {
return {
headers: {
  Authorization: `Bearer ${this.token}`,
},
};
},
},

created() {
// Fetch all products and categories when the component is created
let token = localStorage.getItem("access_token");
if (token == null) {
this.$router.push("/");
} else {
this.token = token;
}
this.fetchCategories();
this.fetchProducts();
document.title = "Manager Dashboard";
},

methods: {
export_product() {
  axios
    .get("http://127.0.0.1:5000/export/products",this.tkn)
    .then((response) => {
      // get the blob make anchor tag and click to download products.csv
      const blob = new Blob([response.data], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "products.csv";
      link.click();
    });
},
closeSearch() {
this.isSearch = false; // Seting isSearch to false when the button is clicked
},
fetchCategories() {
// Make a GET request to fetch  all categories
axios
.get("http://127.0.0.1:5000/categories",this.tkn) 
.then((response) => {
  this.originalCategories = response.data;
})
.catch((error) => {
  if(error.status===401){
    alert("You are Loged Out.Please Login Again to access this page")
  }else{
    console.error("Error fetching categories:", error);
  }
});
},
fetchProducts() {
// Make a GET request to fetch all products
axios
.get("http://127.0.0.1:5000/products",this.tkn)
.then((response) => {
  this.originalProducts = response.data;
})
.catch((error) => {
  if(error.status===401){
    alert("You are Loged Out.Please Login Again to access this page")
  }else{
    console.error("Error fetching Products:", error);
  }
});
},
searchProducts() {
const uniqueProducts = new Set();
if (this.searchKeyword.trim() === "") {
this.searchedProducts = [...this.originalProducts]; // Reseting to the original list of categories
} else {
for (const category of this.originalCategories) {
  if (
    category.name
      .toLowerCase()
      .startsWith(this.searchKeyword.toLowerCase())
  ) {
    // If search query matches category name, add all products from that category
    category.products.forEach((product) => uniqueProducts.add(product));
  } else {
    // If not, check each product in the category
    for (const product of category.products) {
      if (
        product.name
          .toLowerCase()
          .includes(this.searchKeyword.toLowerCase()) ||
        product.expiry_date
          .toLowerCase()
          .includes(this.searchKeyword.toLowerCase()) ||
        product.price_per_unit.toString().includes(this.searchKeyword)
      ) {
        uniqueProducts.add(product);
      }
    }
  }
}
}
this.isSearch = true;
this.searchedProducts = Array.from(uniqueProducts);
},

async deleteCategoryRequest(id) {
  try {
    const foundCategory = this.originalCategories.find(category => category.id === id);
    this.newCategoryRequestData.category_id=id;
    this.newCategoryRequestData.name = foundCategory.name
    const response = await axios.post('http://127.0.0.1:5000/CategoryRequests', this.newCategoryRequestData,this.tkn);
    if (response.status === 201) {
      alert(response.data.message);
      this.$router.push('/manager/dashboard');
    } else {
      console.log('Something went wrong');
    }
  } catch (error) {
    console.error('Error:', error);
  }
},

async confirmProductDelete(category_id, product_id) {
const confirmDelete = confirm(
"Are you sure you want to delete this Product?"
);
if (confirmDelete) {
try {
  const response = await axios.delete(
    `http://127.0.0.1:5000/products?id=${product_id}`,this.tkn
  );
  if (response.status === 200) {
    alert(response.data.message);
    // Update the list of products in the corresponding category after deletion
    this.categories.forEach((category) => {
      if (category.id === category_id) {
        category.products = category.products.filter(
          (product) => product.id !== product_id
        );
      }
    });
  } else {
    console.log("Something went wrong");
  }
} catch (error) {
  console.error("Error deleting product:", error);
}
} else {
// User canceled the deletion
}
},
},

beforeDestroy() {
// Reset isSearch when the component is about to be destroyed
this.isSearch = false;
},
async addDeleteCategoryRequest(category_Id) {
  const foundCategory = this.categories.find(category => category.id === category_Id);
  this.newCategoryRequestData.name = foundCategory.name;
  this.newCategoryRequestData.category_id= foundCategory.id;
  try {
    const response = await axios.post('http://127.0.0.1:5000/CategoryRequests', this.newCategoryRequestData,this.tkn);
    if (response.status === 201) {
      alert(response.data.message);
      this.$router.push('/manager/dashboard');
    } else {
      console.log('Something went wrong');
    }
  } catch (error) {
    console.error('Error:', error);
  }
},
};

export default managerDashboard