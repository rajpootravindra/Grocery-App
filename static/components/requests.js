const requests = {
    template: `<div class="container m-4">
    <div class="row">
        <!-- Category Requests Column -->
        <div class="col-lg-6 mb-4">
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
                    <!-- Populating table with Category Requests data using a loop -->
                    <tr v-for="categoryRequest in categoryRequests">
                        <td>{{categoryRequest.id}}</td>
                        <td>{{categoryRequest.name}}</td>
                        <td>{{categoryRequest.request_type}}</td>
                        <td>{{categoryRequest.sended}}</td>
                        <td>{{categoryRequest.status}}</td>
                        <td>
                        <button 
                        v-if="categoryRequest.status !== 'Approved' && categoryRequest.status !== 'Rejected' " 
                        class="btn btn-success" 
                        @click="approveCategoryRequest(categoryRequest.id)"
                        >Approve</button>

                        <button  v-if="categoryRequest.status !== 'Approved' && categoryRequest.status !== 'Rejected' " class="btn btn-danger" @click="rejectCategoryRequest(categoryRequest.id)">Reject</button>

                        <button class="btn btn-secondary"@click="deleteCategoryRequest(categoryRequest.id)">Delete</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>






        <!-- Manager SignUp Requests Column -->
        <div class="col-lg-6 mb-4">
            <h2>Manager SignUp Requests</h2>
            <table class="table table-bordered">
                <thead>
                    <tr>
                        <th>Email</th>
                        <th>Password</th>
                        <th>Sent On</th>
                        <th>Status{{approveSignUpRequestData.status}}</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- Populate this table with Manager SignUp Requests data using a loop -->

                    <tr v-for="signUpRequest in signUpRequests">
                        <td>{{signUpRequest.email}}</td>
                        <td>********</td>
                        <td>{{signUpRequest.sended_on}}</td>
                        <td class="text-success h6" v-if="signUpRequest.status == 'Approved'">{{signUpRequest.status}}</td>
                        <td class="text-danger h6" v-if="signUpRequest.status == 'Rejected'">{{signUpRequest.status}}</td>
                        <td class="text-warning h6" v-else>{{signUpRequest.status}}</td>
                        <td>
                            <button v-if="signUpRequest.status !== 'Approved' && signUpRequest.status !== 'Rejected' " class="btn btn-success" @click="approveSignUpRequest(signUpRequest.id)">Approve</button>
                            <button  v-if="signUpRequest.status !== 'Approved' && signUpRequest.status !== 'Rejected' " class="btn btn-danger" @click="rejectSignUpRequest(signUpRequest.id)">Reject</button>
                            <button class="btn btn-secondary"@click="deleteSignUpRequest(signUpRequest.id)">Delete</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>`,

data(){
    return{
      //signUpRequestData variables
        signUpRequests:[],
        categoryRequests:[],
        signUpRequestData:{
            email:'',
            password:'',
            role:'manager',
        },
        approveSignUpRequestData:{
            id:null,
            status: '',
        },

        //categoryRequestData variables

        categoryRequestData:{
          name:'',
        },
        dataForUpdateCat:{
          id:null,
          name: ''
        },
        approveCategoryRequestData:{
            id:null,
            status: '',
        },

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
    this.fetchSignUpRequests();
    this.fetchCategoryRequests();
    document.title = "AdminRequests";
},

methods:{
                    // <=====  CategoryRequests methods Section ======>
async fetchCategoryRequests(){
    try{
        const response = await axios.get('http://127.0.0.1:5000/CategoryRequests',this.tkn);
        if( response.status===200){
        this.categoryRequests = response.data;
      }
    }
    catch(error){
        console.error("Error fetching Categories Requests:", error);
      };
},

async approveCategoryRequest(request_Id) {
    if(request_Id){
        console.log(request_Id);
        this.approveCategoryRequestData.id = request_Id;
        const foundRequest = this.categoryRequests.find(request => request.id === request_Id);
        this.categoryRequestData.name=foundRequest.name;
        if(foundRequest.request_type==='Create'){
          try {
            const response = await axios.post('http://127.0.0.1:5000/categories', this.categoryRequestData,this.tkn);
            if(response.status === 201){
              foundRequest.status='Approved';
              this.approveCategoryRequestData.status = 'Approved';
              this.updateStatusOfCatReqTypeCreate();
              alert("Category Created  successfully!");
            }
          } catch (error) {
            if(error.response.status===400){
              foundRequest.status='Rejected';
            this.approveCategoryRequestData.status = 'Rejected';
            this.updateStatusOfCatReqTypeCreate();
            alert("Request Rejected: Category already exists with this name");
            }else{
              alert(error);
            }
            }
        }else if(foundRequest.request_type==='Update'){
          this.dataForUpdateCat.name =foundRequest.name;
          this.dataForUpdateCat.id = foundRequest.category_id;
          try {
            const response = await axios.put('http://127.0.0.1:5000/categories', this.dataForUpdateCat,this.tkn);
            if(response.status === 200){
              foundRequest.status='Approved';
              this.approveCategoryRequestData.status = 'Approved';
              this.updateStatusOfCatReqTypeCreate();
              alert("Category Updated  successfully!");
            }
          } catch (error) {
            if(error.response.status===400){
              foundRequest.status='Rejected';
              this.approveCategoryRequestData.status = 'Rejected';
              this.updateStatusOfCatReqTypeCreate();
              alert("Request Rejected: Category already exists with this name");
            }else{
              alert(error);
            }
          }
        }else if(foundRequest.request_type==='Delete'){
          try {
            const response = await axios.delete(`http://127.0.0.1:5000/categories?id=${foundRequest.category_id}`,this.tkn);
            if(response.status === 200){
              foundRequest.status='Approved';
              this.approveCategoryRequestData.status = 'Approved';
              this.updateStatusOfCatReqTypeCreate();
              alert("Category Deleted  successfully!");
            }
          } catch (error) {
              alert(error);
          }
        }
  }else{
    throw new Error("Aborted:Request id not found");
  }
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

  async rejectCategorypRequest(request_Id){
    this.approveCategoryRequestData.id=request_Id;
    this.approveCategoryRequestData.status='Rejected';
    const response = await axios.put('http://127.0.0.1:5000/CategoryRequests', this.approveCategoryRequestData,this.tkn);
      if( response.status===200){
        const foundRequest = this.categoryRequests.find(request => request.id === request_Id);
        foundRequest.status='Rejected';
        alert(response.data.message);
      }else{
        alert(response.data.message);
      }

  },
                // <======== SignUpRequests methods Section ========>


async fetchSignUpRequests(){
    try{
        const response = await axios.get('http://127.0.0.1:5000/SignUpRequests',this.tkn);
        if(response.status === 200 ) {
        this.signUpRequests = response.data;
      }
    }catch(error) {
        console.error("Error fetching SignUp Requests:", error);
      };
},
async approveSignUpRequest(request_Id) {
    if(request_Id){
        console.log(request_Id);
        this.approveSignUpRequestData.id = request_Id;
        const foundRequest = this.signUpRequests.find(request => request.id === request_Id);
        this.signUpRequestData.email=foundRequest.email;
        this.signUpRequestData.password=foundRequest.password;
        try {
        const response = await axios.post('http://127.0.0.1:5000/register', this.signUpRequestData,this.tkn);
          console.log(response.data.message);
          console.log('Response status code:', response);
          if (response.status === 201) {
            console.log('after 200')
            this.approveSignUpRequestData.status = 'Approved';
            foundRequest.status='Approved';
            this.updateSignUpRequestStatus();
            console.log('update func')
            alert("Manager Registered  successfully!");
          }
        } catch (error) {
            if(error.response.status ===400){
              this.approveSignUpRequestData.status = 'Rejected';
              foundRequest.status='Rejected';
              this.updateSignUpRequestStatus();
              alert("Request Rejected: Manager already exists with this name");
            }else{
              console.error("Error approving Request", error);
            }
          }
    }else{
        throw new Error("Aborted:Request id not found");
    }
  },
 async deleteSignUpRequest(request_Id){
  try {
    const response = await axios.delete(`http://127.0.0.1:5000/SignUpRequests?id=${request_Id}`, {},this.tkn);
    if( response.status===200){
      alert(response.data.message);
      const foundRequest = this.signUpRequests.find(request => request.id === request_Id);
      foundRequest.splice(0,1);
      console.log('After deletion:', signUpRequests);
    }else{
      alert(response.data.message);
    }

  } catch (error) {
    console.error("Error deleting Request", error);
  }
   
  },

  async rejectSignUpRequest(request_Id){
    this.approveSignUpRequestData.id=request_Id;
    this.approveSignUpRequestData.status='Rejected';
    const response = await axios.put('http://127.0.0.1:5000/SignUpRequests', this.approveSignUpRequestData, this.tkn);
      if( response.status===200){
        const foundRequest = this.signUpRequests.find(request => request.id === request_Id);
        foundRequest.status='Rejected';
        alert(response.data.message);
      }else{
        alert(response.data.message);
      }

  },
  async updateSignUpRequestStatus(){
    try {
      const updateResponse = await axios.put('http://127.0.0.1:5000/SignUpRequests', this.approveSignUpRequestData,this.tkn);
  
      if (updateResponse.status === 200) {
        alert(updateResponse.data.message);
      }
    } catch (error) {
      console.error("Error approving Request:", error);
    }
  },

  async updateStatusOfCatReqTypeCreate(){
    const updateResponse = await axios.put('http://127.0.0.1:5000/CategoryRequests', this.approveCategoryRequestData,this.tkn);

    if (updateResponse.status === 200) {
      alert(updateResponse.data.message);
    }
  }
},

}

export default requests