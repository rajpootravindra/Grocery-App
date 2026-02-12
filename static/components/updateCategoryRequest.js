const updateCategoryRequest = {
    template: `<div class="m-5 shadow p-5">
    <legend class="border-bottom mb-4 text-center text-success-emphasis">Update Category Request</legend>
    <div class="form-group">
        <label for="name" class="form-control-label mb-3">Name</label>
        <input type="text" name="name" class="form-control form-control-lg" v-model="updateCategoryRequestData.name" required>
    </div>
    <div class="form-group text-center mt-3">
        <button class="btn btn-outline-info" @click="updateCategoryRequest">Send Request</button>
    </div>
              </div>`,

    data() {
      return {
        updateCategoryRequestData: {
          name: "",
          request_type:'Update',
          category_id:this.$route.params.id,
        },
        token:""
      };
    },
    computed: {
        tkn() {
          return {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          };
        },
      },
    created() {
        this.getCategoryRequest();
        let token = localStorage.getItem("access_token");
        if (token == null) {
          this.$router.push("/");
        } else {
          this.token = token;
        }
        document.title = "UpdateCategoryRequest";
    },
    methods: {
      async updateCategoryRequest() {
        try {
          const response = await axios.post('http://127.0.0.1:5000/CategoryRequests', this.updateCategoryRequestData,this.tkn);
          if (response.status === 201) {
            alert(response.data.message);
            this.$router.push('/manager/dashboard');
          }
        } catch (error) {
          console.error('Error:', error);
        }
      },
      async getCategoryRequest() {
        console.log(this.$route.params.id);
        try {
          const response = await axios.get(`http://127.0.0.1:5000/categories?id=${this.$route.params.id}`,this.tkn);
          if (response.status === 200) {
            this.updateCategoryRequestData.name=response.data.name;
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
export default updateCategoryRequest