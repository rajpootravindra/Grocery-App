const summary = {
    template: `
        <div class=" text-center m-3">
        <h1>Summary</h1>
    <img src="static/graph_images/summary.png" alt="Summary Image" width="800" height="600">
</body>
        </div>
    `,

    data() {
      return {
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
    created() {
      // Fetch user's bookings and all shows when the component is created
      let token = localStorage.getItem("access_token");
      if (token == null) {
        this.$router.push("/");
      } else {
        this.token = token;
      }
      this.getSummary();
      document.title = "Summary";
    },
    methods: {
      async getSummary() {
        try {
          const response = await axios.get('http://127.0.0.1:5000/summary',this.tkn);
    
          if (response.status === 200) {
            console.log(response.statusText);
          } else {
            console.log('Something went wrong');
          }
        } catch (error) {
          console.error('Error:', error);
        }
      },
    
    
    },
    
}
export default summary