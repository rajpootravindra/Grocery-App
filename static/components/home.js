const home = {
    template: `<div>
    <div class="row text-center  rounded-4 p-3 m-3">
    <div class="border border-primary border-3  p-5 m-3 rounded-4 col-lg-5 mb-4">
            <fieldset class="form-group">
                <legend class="border-bottom mb-4">Manager/Admin</legend>
                <div class="form-group">
                  <label for="email">Email:</label>
                  <input type="email" class="form-control" name="email" required pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}" v-model="managerData.email" required>
                </div>
                <div class="form-group">
                    <label  class="form-control-label">Password</label>
                    <input type="password" class="form-control" v-model="managerData.password" required>
                </div>
            </fieldset>
            <div class="form-group m-3">
                <button class="btn btn-outline-info mx-3" @click="loginManager">Login</button>
                <button   class="btn btn-outline-info" @click="registerManager">Manager Register</button>
            </div>
    </div>

    <div class="col-lg-5 m-3 mb-4 border border-primary border-3 p-5 rounded-4">
            <fieldset class="form-group">
                <legend class="border-bottom mb-4">User</legend>
                <div class="form-group">
                <label  class="form-control-label">Email</label>
                <input class="form-control" pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}" v-model="userData.email" required>
                </div>
                <div class="form-group">
                    <label class="form-control-label">Password</label>
                    <input type="password"  name="password" v-model="userData.password" class="form-control" required>
                </div>
            </fieldset>
            <div class="form-group m-3">
                <button  class="btn btn-outline-info" @click="loginUser">Login</button>
                <button  class="btn btn-outline-info" @click="registerUser">Register</button>
            </div>

    </div>
</div>
    </div>`,
    data() {
        return {
          userData: {
            email: '',
            password: '',
            role:'user',
          },
          managerData:{
            email: '',
            password: '',
            role: 'manager',
          },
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
          let token = localStorage.getItem("access_token");
          if (token == null) {
          this.$router.push("/");
          } else {
          this.token = token;
          }
          this.checkLogin();
          document.title = "Home";
          },
    methods: {
        async loginUser(e) {
          e.preventDefault();
            try {
              const response = await axios.post('http://127.0.0.1:5000/login', this.userData, {
                headers: {
                  'Content-Type': 'application/json',
                },
              });
              if (response.status === 200) {
                const data = response.data;
                console.log(data.access_token);
                console.log(data.role);
                localStorage.setItem('access_token', data.access_token);
                localStorage.setItem('role', data.role);
                if(data.role==='admin'){
                    this.$router.push('/admin/dashboard');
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
        async loginManager(e) {
            e.preventDefault();
              try {
                const response = await axios.post('http://127.0.0.1:5000/login', this.managerData, {
                  headers: {
                    'Content-Type': 'application/json',
                  },
                });
                if (response.status === 200) {
                  const data = response.data;
                  localStorage.setItem('access_token', data.access_token);
                  localStorage.setItem('role', data.role);
                  if(data.role==='admin'){
                      this.$router.push('/admin/dashboard');
                  }else if(data.role==='user'){
                      this.$router.push('/user/dashboard');
                  } else if(data.role==='manager'){
                    this.$router.push('/manager/dashboard');
                  }
                } else {
                  console.log('Something went wrong');
                }
              } catch (error) {
                console.error('Error:', error);
              }
            },
        async checkLogin() {
              try {
                const response = await axios.get('http://127.0.0.1:5000/check_login',this.tkn);
                if (response.status === 200) {
                  alert('home')
                  const data = response.data;
                  localStorage.setItem('role', data.role);
                  if(data.role ==='admin'){
                      this.$router.push('/admin/dashboard');
                  }else if(data.role==='user'){
                      alert('home')
                      this.$router.push('/user/dashboard');
                  }else if(data.role==='manager'){
                    this.$router.push('/manager/dashboard');
                }
                } else {
                  console.log('Something went wrong');
                }
              } catch (error) {
                console.error('Error:', error);
              }
            },
        async registerManager() {
            try {
              const response = await axios.post('http://127.0.0.1:5000/SignUpRequests', this.managerData, {
                headers: {
                  'Content-Type': 'application/json',
                },
              });
              if (response.status === 201) {
                alert(response.data.message);
              } else {
                console.log('Something went wrong');
              }
            } catch (error) {
              console.error('Error:', error);
            }
          },
        async registerUser(e) {
            e.preventDefault();
              try {
                const response = await axios.post('http://127.0.0.1:5000/register', this.userData, {
                  headers: {
                    'Content-Type': 'application/json',
                  },
                });
                if (response.status === 201) {
                  alert(response.data.message)
                } else {
                  console.log('Something went wrong');
                }
              } catch (error) {
                console.error('Error:', error);
              }
            },
    }
}

export default  home