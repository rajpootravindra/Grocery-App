const updateProduct = {
    template: `<div>
    <div class="container shadow border border-3 rounded-3 m-5">
            <legend class="border-bottom mb-4 text-center">Update Product</legend>
            <div class="form-group mb-3">
                <label for="name" class="form-control-label">Name of Product</label>
                <input type="text" name="name" class="form-control border border-3" v-model="upProduct.name" required>
            </div>
            <div class="form-group mb-3">
                <label for="expiry_date" class="form-control-label">Expiry Date</label>
                <input type="text" name="expiry_date" class="form-control" v-model="upProduct.expiry_date">
            </div>
            <div class="form-group mb-3">
                <label for="price_per_unit" class="form-control-label">Price Per Unit</label>
                <input type="text" name="price_per_unit" class="form-control" v-model="upProduct.price_per_unit" required>
            </div>
            <div class="form-group mb-3">
                <label for="unit" class="form-control-label">Unit</label>
                <select name="unit" class="form-control" v-model="upProduct.unit" required>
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
                <input type="text" name="stock" class="form-control" v-model="upProduct.stock" required>
            </div>
            <div class="form-group mb-3 text-center">
            <button  @click="updateProduct()">update</button>
            </div>
    </div>
              </div>`,

    data() {
      return {
        upProduct: {
          id:this.$route.params.id,
          category_id: null,
          expiry_date: "",
          name: "",
          price_per_unit: null,
          stock: null,
          unit: "",
        },
        token:"",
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
        document.title = "UpdateProduct";
        this.getProduct();
    },
    methods: {
      async updateProduct() {
        try {
          const response = await axios.put('http://127.0.0.1:5000/products', this.upProduct,this.tkn);
          if (response.status === 200) {
            alert(response.data.message);
            this.$router.push('/admin/dashboard');
          } else if(response.status===404) {
            alert(response.data.message);
          }else{
            alert(response.statusText);
          }
        } catch (error) {
          console.error('Error:', error);
        }
      },
      async getProduct() {
        try {
          const response = await axios.get(`http://127.0.0.1:5000/products?id=${this.$route.params.id}`,this.tkn);
          if (response.status === 200) {
            this.upProduct=response.data;
            console.log(response.data);
          } else {
            console.log('Something went wrong');
          }
        } catch (error) {
          console.error('Error:', error);
        }
      },
    },

}
export default updateProduct