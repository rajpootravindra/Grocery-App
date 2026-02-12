const updateCategory = {
    template:`<div>
    <div>
    <legend class="border-bottom mb-4 text-center text-success-emphasis">Update Category</legend>
    <div class="form-group">
        <label  class="form-control-label mb-3">Name</label>
        <input class="form-control form-control-lg" v-model="upCategory.name" required>
    </div>
    <div class="form-group text-center mt-3">
        <button  @click="updateCategory()" >update</button>
    </div>
    </div>
    </div>`,

    data(){
        return{
            upCategory:{
                id:this.$route.params.id,
                name:""
            },
            token:""
        }
    },
   
    created(){
        let token = localStorage.getItem("access_token");
        if (token == null) {
          this.$router.push("/");
        } else {
          this.token = token;
        }
        this.getCategory();
        document.title = "UpdateCategory";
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

      methods:{
        async updateCategory() {
            try {
              const response = await axios.put(`http://127.0.0.1:5000/categories?id=${this.$route.params.id}`, this.upCategory,this.tkn);
              if (response.status === 200) {
                alert(response.data.message);
                this.$router.push('/admin/dashboard');
              } else {
                console.log('Something went wrong');
              }
            } catch (error) {
              console.error('Error:', error);
            }
          },
          async getCategory() {
            try {
              const response = await axios.get(`http://127.0.0.1:5000/categories?id=${this.$route.params.id}`,this.tkn);
              if (response.status === 200) {
                this.upCategory.name=response.data.name;
                this.upCategory.id=response.data.id;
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

export default updateCategory

