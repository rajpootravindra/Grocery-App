const newProduct = {
    template: `<div>
    <div class="container shadow border border-3 rounded-3 m-5 p-5">
            <legend class="border-bottom mb-4 text-center">New Product</legend>
            <div class="form-group mb-3">
                <label for="name" class="form-control-label">Name of Product</label>
                <input type="text" name="name" class="form-control border border-3" v-model="newProduct.name" required>
            </div>
            <div class="form-group mb-3">
                <label for="expiry_date" class="form-control-label">Expiry Date</label>
                <input type="text" name="expiry_date" class="form-control" v-model="newProduct.expiry_date">
            </div>
            <div class="form-group mb-3">
                <label for="price_per_unit" class="form-control-label">Price Per Unit</label>
                <input type="text" name="price_per_unit" class="form-control" v-model="newProduct.price_per_unit" required>
            </div>
            <div class="form-group mb-3">
                <label for="unit" class="form-control-label">Unit</label>
                <select name="unit" class="form-control" v-model="newProduct.unit" required>
                    <option value="">Select Unit</option>
                    <option value="kg">kg</option>
                    <option value="liter">liter</option>
                    <option value="gm">gm</option>
                    <option value="pack">pack</option>
                    <option value="pcs">pcs</option>
                    <option value="dozen">dozen</option>
                </select>
            </div>
            <div class="form-group mb-3">
                <label for="stock" class="form-control-label">Stock</label>
                <input type="text" name="stock" class="form-control" v-model="newProduct.stock" required>
            </div>
            <div class="form-group mb-3 text-center">
                <button class="btn btn-outline-info" @click="addProduct()">Save</button>
            </div>
    </div>
              </div>`,

    data() {
      return {
        newProduct: {
          category_id: this.$route.params.id,
          expiry_date: "",
          name: "",
          price_per_unit: null,
          stock: null,
          unit: "",
        },
        token:""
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
        document.title = "NewProduct";
    },
    methods: {
      async addProduct() {
        try {
          const response = await axios.post('http://127.0.0.1:5000/products', this.newProduct,
          this.tkn);
          if (response.status === 201) {
            console.log(response.data.message);
            alert(response.data.message);
            this.$router.push('/admin/dashboard');
          } else {
            console.log('Something went wrong');
          }
        } catch (error) {
          console.error('Error:', error);
        }
      },
    },

}
export default newProduct