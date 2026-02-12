const newCategory = {
    template: `<div class="m-5 p-5 border shadow">
    <legend class="border-bottom mb-4 text-center text-success-emphasis">New Category</legend>
    <div class="form-group">
        <label for="name" class="form-control-label mb-3">Name</label>
        <input type="text" name="name" class="form-control form-control-lg" v-model="newCategory.name" required>
    </div>
    <div class="form-group text-center mt-3">
        <button class="btn btn-outline-info" @click="addCategory()">Save</button>
    </div>
              </div>`,

    data() {
      return {
        newCategory: {
          name: "",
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
        document.title = "NewCategory";
    },
    methods: {
      async addCategory() {
        try {
          const response = await axios.post('http://127.0.0.1:5000/categories', this.newCategory,this.tkn);
          if (response.status === 201) {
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
export default newCategory