const managerRequests = {
    template: `<div class="container mt-4 ">
    <div class="row">
        <!-- Category Requests Column -->
        <div class="col-lg-10 mb-4">
            <h2>Category Requests</h2>
            <table class="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Request Type</th>
                        <th>Sent On</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- Populate this table with Category Requests data using a loop -->
                    <tr v-for="categoryRequest in categoryRequests">
                        <td>{{categoryRequest.id}}</td>
                        <td>{{categoryRequest.name}}</td>
                        <td>{{categoryRequest.request_type}}</td>
                        <td>{{categoryRequest.sended}}</td>
                        <td>{{categoryRequest.status}}</td>
                        <td>
                        <button class="btn btn-secondary" @click="deleteCategoryRequest(categoryRequest.id)" :disabled="categoryRequest.status !== 'Pending'">Delete</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>`,

data(){
    return{
        categoryRequests:[],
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
    let token = localStorage.getItem("access_token");
    if (token == null) {
      this.$router.push("/");
    } else {
      this.token = token;
    }

    this.fetchCategoryRequests();
    document.title = "ManagerRequests";
},

methods:{
                    // <=====  CategoryRequests methods Section ======>
async fetchCategoryRequests(){
    try{
        const response = await axios.get('http://127.0.0.1:5000/CategoryRequests',this.tkn);
        if( response.status===200){
        this.categoryRequests = response.data;
        console.log()
      }
    }
    catch(error){
        console.error("Error fetching Categories Requests:", error);
      };
},


 async deleteCategoryRequest(request_Id){
  console.log(request_Id);
  try {
    const response = await axios.delete(`http://127.0.0.1:5000/CategoryRequests?id=${request_Id}`, {},this.tkn);
    if( response.status===200){
      for (let i = 0; i < this.categoryRequests.length; i++) {
          if (this.categoryRequests[i].id === request_Id) {
              this.categoryRequests.splice(i, 1);
              break;
          }
      }
      alert(response.data.message);
    }
  } catch (error) {
    alert(error);
  }
  },

},

}

export default managerRequests