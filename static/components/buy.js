const buy_page = {
    template: `
        <div>
        <div class="container border shadow m-3 p-3">
  <div class="row">
    <div class="col-md-6">
      <div class="h6 container border shadow">
        <h3 class="text-center my-3">Product Details</h3>
        <table class="table table">
          <tbody>
            <tr>
              <th scope="row">Product:</th>
              <td><strong>{{ product.name }}</strong></td>
            </tr>
            <tr>
              <th scope="row">Product Expiry:</th>
              <td>
                <strong>
                  {{ product.expiry_date }}
                </strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Available Quantity:</th>
              <td><strong>{{ product.stock }} {{product.unit}}</strong></td>
            </tr>
            <tr>
              <th scope="row">Price/{{ product.unit }}:</th>
              <td><span>{{ product.price_per_unit }}</span></td>
            </tr>
            <tr>
              <th scope="row">Total:</th>
              <td><span class="text-primary">{{bdata.total}}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="col-md-6 border border-2 border shadow">
      <legend class="h4 my-3 text-center">Fill Quantity</legend>


      <form method="POST" action="">
        <div class="text-danger h6"></div>
        <div class="form-group mb-3">
          <label class="form-label">Quantity</label>
          <input type="number"  v-model="bdata.num_items" class="form-control form-control-lg" min="1" :max="product.stock" required>
        </div>
        <div class="form-group text-center mb-3">
          <button type="submit" class="btn btn-outline-info" @click="buyProduct">Place Order</button>
        </div>
      </form>
    </div>
  </div>
</div>
        </div>
    `,

    data() {
      return {
        product: null,
        bdata: {
          product_id: null,
          num_items: 1,
          total: 0,
        },
        token:'',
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
    watch: {
      'bdata.num_items': function (newVal, oldVal) {
        this.calculateTotal();
      },
    },
    
    created() {
      let token = localStorage.getItem("access_token");
      if (token == null) {
        this.$router.push("/");
      } else {
        this.token = token;
      };
      this.fetchProduct();
      this.calculateTotal();
      document.title = "Buy Page";
    },
    methods: {
      async fetchProduct() {
        try {
          const response = await axios.get(`http://127.0.0.1:5000/products?id=${this.$route.params.id}`, this.tkn);
          if (response.status === 200) {
            const data = response.data;
            console.log(data);
            this.product = data;
            this.bdata.product_id = data.id;
            this.bdata.total=data.price_per_unit // Update product_id
          } else {
            console.log('Something went wrong');
          }
        } catch (error) {
          console.error('Error:', error);
        }
      },
      async buyProduct(e) {
        e.preventDefault();
        console.log("inside buyProduct");
        try {
          const response = await axios.post('http://127.0.0.1:5000/placeOrder', this.bdata,this.tkn);
          if (response.status === 200) {
            alert(response.data.message);
          }
        } catch (error) {
          alert('Error: ' + error.toString());
        }
      },
      calculateTotal() {
        this.bdata.total = this.product.price_per_unit * this.bdata.num_items;
      },
    },
}
export default buy_page