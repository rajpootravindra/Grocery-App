
Grocery Store Application

Description: This app consists of an admin panel and multiple user accounts.
Users can browse and order products categorized by various categories. The admin can manage categories, products.
The application will have features for adding, updating, and removing products from the cart, as well as checking out and placing orders.


Installation:
# Navigate to the project directory
cd grocery_store
# setup vertual environment
python -m venv myenv
# Install dependencies
pip install -r requirements.txt



Usage:
command to run this application
python app.py

API Documentation:
Api for CRUD on Category and Product
1.endpoints for categoy:-
   [GET] to get all categories- http://127.0.0.1:5000/categories
   [GET] to fetch a single category- http://127.0.0.1:5000/categories/{id}
   [POST] to add a category - http://127.0.0.1:5000/categories
   [PUT] to update a category- http://127.0.0.1:5000/categories/{id}
   [DELETE] to delete a category- http://127.0.0.1:5000/categories/{id}

2.endpoints for product:-
 [GET] to get all products- http://127.0.0.1:5000/products
   [GET] to fetch a single product- http://127.0.0.1:5000/products/{id}
   [POST] to add a product - http://127.0.0.1:5000/products
   [PUT] to update a product- http://127.0.0.1:5000/products/{id}
   [DELETE] to delete a product- http://127.0.0.1:5000/products/{id}

  


3.endpoints for cart:-
   [GET] to get all products- http://127.0.0.1:5000/getCartItems
   [POST] add a item to cart - http://127.0.0.1:5000/addToCart
   [DELETE] delete a item from cart - http://127.0.0.1:5000/products
   [PUT] to update quantity by one- http://127.0.0.1:5000/cart/updateQuantity/{cart_item_id}

4.endpoints for orders,summary and export:-

   [GET] to get all orders of a user- http://127.0.0.1:5000/getOrders
   [POST] place a order- http://127.0.0.1:5000/placeOrder
   [POST] checkout from cart - http://127.0.0.1:5000/checkout
   [GET] to get statics of sold products- http://127.0.0.1:5000/summary
   [GET] to get products.csv-http://127.0.0.1:5000/export/products


5.endpoints for ManagerRequestsAndCategoeyRequests:-

   [GET] to get all category Requests- http://127.0.0.1:5000/CategoryRequests
   [POST] to add a categor request - http://127.0.0.1:5000/CategoryRequests
   [PUT] to update a category- http://127.0.0.1:5000/categories/{id}
   [DELETE] to delete  a categor request - http://127.0.0.1:5000/CategoryRequests

    [GET] to fetch all signup requests from manager- http://127.0.0.1:5000/SignUpRequests
    [POST] to add a signup request from manager- http://127.0.0.1:5000/SignUpRequests
    [PUT] to update signup requests from manager- http://127.0.0.1:5000/SignUpRequests
    [DELETE] To delete signup request from manager- http://127.0.0.1:5000/SignUpRequests

6. Endpoints for Authentication
[POST] to register -http://127.0.0.1:5000/register
[POST] to login -http://127.0.0.1:5000/login
[GET] to check if user loged in -http://127.0.0.1:5000/check_login


Database Setup:

.db file for database is auto create in instance folder when app run.



Commands for Redis Server:-
   To Start Redis: sudo systemctl start redis
   To Stop Redis: sudo systemctl stop redis
   to Check status : sudo systemctl status redis

