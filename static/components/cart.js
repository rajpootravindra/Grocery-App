const cart = {
    template: `<div class="m-3">
    <div>
    <div v-if="cartItems.length">
      <table class="table border fw-bold shadow">
        <thead>
          <tr>
            <th scope="col">Product Name</th>
            <th scope="col">Unit</th>
            <th scope="col">Price/Unit</th>
            <th scope="col">Quantity</th>
            <th scope="col">SubTotal</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody class="text-primary fw-bold">
          <!-- Use v-for to loop through cart_items -->
          <tr v-for="cartItem in cartItems" :key="cartItem.id">
          <td>
              <div class="d-flex align-items-center">
                <span>{{ cartItem.product.name }}</span>
              </div>
            </td>
            <td>
              <div class="d-flex align-items-center">
                <span>{{ cartItem.product.unit }}</span>
              </div>
            </td>
            <td>
              <div class="d-flex align-items-center">
                <span>{{ cartItem.product.price_per_unit }}</span>
              </div>
            </td>
            <td>
            <div class="d-flex align-items-center">
              <span>{{ cartItem.quantity }}</span>
            </div>
          </td>
          <td>
            <div class="d-flex align-items-center">
              <span>{{ cartItem.total }}</span>
            </div>
          </td>
          <td>
            <div class="d-flex align-items-center">
              <span class="btn btn-outline-danger" @click="removeFromCart(cartItem.id)">Remove</span>
            </div>
          </td>
          </tr>
        </tbody>
        <tfoot class="text-center">
          <tr>
            <th colspan="4" class="h5">Grand Total:</th>
            <td class="d-flex align-items-center text-primary h5">
              <!-- Display the grand_total -->
              <span>{{ grand_total }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <div class="container p-5 m-5">
        <button
          class="btn btn-outline-success p-3 m-5" @click="placeOrder"
          >Place Order</button
        >
      </div>
    </div>

    <!-- Use v-else to display when cart_items.length is 0 -->
    <div class="text-center m-5" p-5 v-else>
      <h3 class="m-5">Opps! Your cart is Empty.please add items to the cart.</h3>
      <router-link to="/user/dashboard" class="btn btn-outline-success">add items to checkout</router-link>
    </div>
  </div>

    </div>`,
    data(){
        return{
          cartItems: [],
          grand_total:0,
          token:'',
        }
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
    created(){
      console.log("created hook is called");
      let token = localStorage.getItem("access_token");
      if (token == null) {
        this.$router.push("/");
      } else {
        this.token = token;
      };
      this.getItems();
      document.title = "Cart";
    },
    methods:{
      async getItems() {
        try {
          const response = await axios.get('http://127.0.0.1:5000/getCartItems',this.tkn);
          if (response.status === 200) {
            this.cartItems = response.data;
            this.grand_total = this.cartItems.reduce((total, item) => total + item.total, 0);
          }
        } catch (error) {
          console.error('Error:', error);
        }
      },
      async placeOrder() {
        try {
          const response = await axios.post('http://127.0.0.1:5000/checkout', {},this.tkn);
          if (response.status === 200) {
            alert(response.data.message);
            this.cartItems=null;
          }
        } catch (error) {
          alert('Error: ' + error.toString());
        }
      },
      async removeFromCart(id) {
        try {
          const response = await axios.delete(`http://127.0.0.1:5000/removeFromCart?id=${id}`,this.tkn);
          if (response.status === 200) {
            alert(response.data.message);
            this.removeFromCartItemList(id)
          }
        } catch (error) {
          alert('Error: ' + error.toString());
        }
      },
      removeFromCartItemList(id){
        const index = this.cartItems.findIndex(item => item.id === id);

        if (index !== -1) {
            this.cartItems.splice(index, 1);
          } else {
            console.log("Item not found in cartItems.");
          }
      },


    }
}

export default cart