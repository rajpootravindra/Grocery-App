import home from  './components/home.js'
import cart from './components/cart.js'
import userDashboard from './components/userDashboard.js'
import managerDashboard from './components/managerDashboard.js'
import orders from './components/orders.js'
import adminDashboard from './components/adminDashboard.js'
import buy from './components/buy.js'
import newProduct from './components/newProduct.js'
import updateProduct from './components/updateProduct.js'
import newCategory from './components/newCategory.js'
import updateCategory from './components/updateCategory.js'
import summary from './components/summary.js'
import requests from './components/requests.js'
import newCategoryRequest from './components/newCategoryRequest.js'
import updateCategoryRequest from './components/updateCategoryRequest.js'
import managerRequests from './components/managerRequests.js'


const routes = [
    { path: '/', component: home },
    { path: '/user/dashboard', component: userDashboard},
    { path: '/manager/dashboard', component: managerDashboard},
    { path: '/orders', component: orders},
    { path: '/admin/dashboard', component: adminDashboard},
    { path: '/cart', component: cart},
    { path: '/buy/:id', component: buy},
    { path: '/newproduct/:id', component: newProduct},
    { path: '/updateProduct/:id', component: updateProduct},
    { path: '/newCategory', component: newCategory},
    { path: '/updateCategory/:id', component: updateCategory},
    { path: '/summary', component: summary},
    { path: '/requests', component: requests},
    { path: '/newCategoryRequest' , component: newCategoryRequest},
    { path: '/updateCategoryRequest/:id', component: updateCategoryRequest},
    { path: '/managerRequests', component: managerRequests},
]


const router = new VueRouter({
    routes,
    base:'/',
})



const app = new Vue({ 
    el: '#app',
    router,
    data(){
      return {
        role:this.role=localStorage.getItem("role"),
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
      created() {
      // Fetch all products and categories when the component is created
      this.checkLogin();
      },
    methods:{
        async logout() {
                localStorage.clear();
                this.$router.push('/');
        },
        async checkLogin() {
            try {
              let token = localStorage.getItem("access_token");
              if (token == null) {
              this.$router.push("/");
              } else {
              this.token = token;
              }
              const response = await axios.get('http://127.0.0.1:5000/check_login',this.tkn);
              if (response.status === 200) {
                // alert(' from index');
                const data = response.data;
                this.role=data.role;
                // alert(data.role)
                localStorage.setItem("role",data.role);
                this.role=localStorage.getItem("role")

                if(data.role==='admin'){
                    this.$router.push('/admin/dashboard');
                }else if(data.role==='manager'){
                    // alert('in manager dash')
                    this.$router.push('/manager/dashboard');
                }else if(data.role==='user'){
                    this.$router.push('/user/dashboard');
                }
              } else {
                console.log('Something went wrong');
              }
            } catch (error) {
              console.error('Error:', error);
            }
          },
    },
})