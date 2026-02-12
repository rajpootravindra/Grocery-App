const userDashboard = {
    template: `<div>
    <div class="container">
    <div class="row">
        <div class="col-sm-6">
            <div class="card text-center">
            <h3>User's Dashboard</h3>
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
        <div class="col-sm-2">
            <div class="card">
            <router-link to="/cart" class="btn btn-outline-success">My Cart</router-link>
            <router-link to="/orders" class="btn btn-outline-success">My Orders</router-link>
            </div>
        </div>
    </div>
</div>
            <div class="" v-if="isSearch">
            <button @click="closeSearch" class="close-btn">X</button>

            <div class="row" v-if="searchedProducts.length > 0">
                  <div class="col-md-4 " v-for="product in searchedProducts" :key="product.id">
                    <div class="card mb-3">
                      <div class="card-body">
                        <h5 class="card-title">{{ product.name }}</h5>
                        <p class="card-text">Price: Rs {{ product.price_per_unit }}/{{ product.unit }}</p>
                        <p class="card-text">Expiry Date: {{ product.expiry_date }}</p>
                              <div v-if="product.stock > 0">
                              <router-link :to="'/buy/' + product.id" class="mx-3 btn btn-outline-success">buy</router-link>
                              <button class="btn btn-outline-success" @click="addToCart(product.id)">Add to Cart</button>
                              </div>
                              <div class="text-danger" v-else>Out of Stock</div>
                      </div>
                    </div>
                  </div>
            </div>
                <div v-else >No match found</div>
            </div>




          <div class="container mt-4" v-else>
            <div v-for="category in originalCategories" :key="category.id">
              <!-- Category Name -->
              <h3 class="text-center">{{ category.name }}</h3>
              <div class="row">
                <div v-for="product in category.products" :key="product.id" class="col-md-4">
                  <!-- Product Card -->
                  <div class="card mb-3 shadow">
                    <div class="card-body">
                      <h5 class="card-title">{{ product.name }}</h5>
                      <p class="card-text">Price:Rs {{ product.price_per_unit }}/{{ product.unit }}</p>
                      <p class="card-text">Expiry Date: {{ product.expiry_date }}</p>
                              <div v-if="product.stock > 0">
                              <router-link :to="'/buy/' + product.id" class="mx-3 btn btn-outline-success">buy</router-link>
                              <button class="btn btn-outline-success" @click="addToCart(product.id)">Add to Cart</button>
                              </div>
                              <div class="text-danger" v-else>Out of Stock</div>

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
</div>
`,

  data() {
    return {
      originalCategories: [],
      searchedProducts: [],
      originalProducts:[],
      searchKeyword: "",
      token: "",
      isSearch:false,
      buyData: {
        num_items: 1,
        total: 0.0,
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
    let token = localStorage.getItem("access_token");
    if (token == null) {
      this.$router.push("/");
    } else {
      this.token = token;
    }
    this.fetchCategories();
    this.fetchProducts();
    document.title = "UserDashboard";

  },

  methods: {
    async addToCart(product_id) {
      try {
        const response = await axios.post('http://127.0.0.1:5000/addToCart',{
          "id": `${product_id}`,
        },this.tkn);
        if (response.status === 200) {
          const msg = response.data.message;
          alert(msg);
        } else {
          console.log('Something went wrong');
        }
      } catch (error) {
        console.error('Error:', error);
      }
    },
    closeSearch() {
      this.isSearch = false; // Set isSearch to false when the button is clicked
    },
    fetchCategories() {
      // Make a GET request to fetch user's bookings
      axios
        .get("http://127.0.0.1:5000/categories",this.tkn) // Adjust the URL accordingly
        .then((response) => {
          this.originalCategories = response.data;
          console.log(this.categories);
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
        .get("http://127.0.0.1:5000/products",this.tkn) // Adjust the URL accordingly
        .then((response) => {
          this.originalProducts = response.data;
        })
        .catch((error) => {
          if(error.status===401){
            alert("You are Loged Out.Please Login Again to access this page")
          }else{
            console.error("Error fetching categories:", error);
          }
        });
    },
    searchProducts() {
      const uniqueProducts = new Set();
      if (this.searchKeyword.trim() === "") {
        this.searchedProducts = [...this.originalProducts]; // Reset to the original list of products
      } else {
        for (const category of this.originalCategories) {
          if (category.name.toLowerCase().startsWith(this.searchKeyword.toLowerCase())) {
            // If search query matches category name, add all products from that category
            category.products.forEach((product) => uniqueProducts.add(product));
          } else {
            // If not, check each product in the category
            for (const product of category.products) {
              if (
                product.name.toLowerCase().includes(this.searchKeyword.toLowerCase()) ||
                product.expiry_date.toLowerCase().includes(this.searchKeyword.toLowerCase()) ||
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

    // Note: Ensure that you have the appropriate data structure for products, including the category name.

  },
  beforeDestroy() {
    // Reset isSearch when the component is about to be destroyed
    this.isSearch = false;
  },
};


export default userDashboard