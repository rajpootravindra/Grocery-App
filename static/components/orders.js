const orders = {
    template: `<div>
    <div  class="container mt-5 text-center shadow" v-if="orders.length">
    <h1>Order List</h1>
    <table class="table table-striped" border>
        <thead class="border">
            <tr>
                <th>ID</th>
                <th>No. of Items</th>
                <th>Amount</th>
                <th>Placed On</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="order in orders" :key="order.id">
                <td>{{ order.id }}</td>
                <td>{{ order.num_items }}</td>
                <td>{{ order.total }}</td>
                <td>{{ order.placed_on }}</td>
            </tr>
        </tbody>
    </table>
</div>
<div v-else>
<p>Opps! You have not placed any order yet</p>
<router-link to="/user/dashboard" class="btn btn-outline-success">Buy products first</router-link>
<div>

    </div>`,
    data(){
        return{
            orders:[],

            success: true,
            error: 'somthing went wrong',
            token:''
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
        let token1 = localStorage.getItem("access_token");
        if (token1 == null) {
          this.$router.push("/");
        } else {
          this.token = token1;
        }
        this.fetchOrders();
        document.title = "Orders";
    },

    methods:{
    async fetchOrders(){
        const res = await axios.get('http://127.0.0.1:5000/getOrders',this.tkn).then((response) => {
            this.orders = response.data;
            console.log(this.orders);
          })
          .catch((error) => {
            console.error("Error fetching categories:", error);
          });
    },
},
}

export default orders