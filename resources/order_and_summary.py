from models import User, db,Order,Product,Category,Cart
from schemas import  StatusMessageSchema,OrderGetSchema,OrderPostSchema
from flask_smorest import Blueprint
import matplotlib.pyplot as plt
from flask.views import MethodView
from cache import cache
from cache import cache
from flask import send_file,jsonify
from flask_jwt_extended import (
    get_jwt_identity,
    jwt_required
)

import task
def user_loader(user_id):
    if User.query.get(int(user_id)) is not None:
        return User.query.get(int(user_id))
    else:
        return None




order_and_summary_bp = Blueprint("OrdersAndSummary", __name__, description="Oprations on Orders and Summary")



@order_and_summary_bp.route("/getOrders", methods=["GET"])

class GetOrdersResource(MethodView):
    @order_and_summary_bp.response(200,OrderGetSchema(many=True))
    @order_and_summary_bp.response(404, StatusMessageSchema)
    @jwt_required()
    @cache.cached(timeout=15)
    def get(self):
        current_user=user_loader(get_jwt_identity())
        orders = Order.query.filter_by(user_id=current_user.id).all()
        if orders:
            json_orders=OrderGetSchema(many=True).dump(orders)
            return jsonify(json_orders)
        return {'message': 'No Order found'}, 404


@order_and_summary_bp.route("/placeOrder", methods=['POST'])

class PlaceOrderResource(MethodView):
    @order_and_summary_bp.arguments(OrderPostSchema)
    @order_and_summary_bp.response(200, StatusMessageSchema)
    @jwt_required()
    def post(self,data):
        current_user=user_loader(get_jwt_identity())
        product_id= data.get("product_id")
        num_items=data.get("num_items")
        total=data.get("total")
        if product_id:
            product=Product.query.filter_by(id=product_id).first()
            if num_items > product.stock:
                return {'message':'You can not buy more then availble stock'},422
            order=Order(user_id=current_user.id,num_items=num_items,total=total)
            product.stock = product.stock - int(num_items)
            product.sold = product.sold + int(num_items)
            db.session.add(order)
            db.session.commit()
            return{'message':'Order placed successfully!'},200
        return{'message': 'Product Not Found'}

@order_and_summary_bp.route("/checkout", methods=['POST'])

class CheckOutResource(MethodView):
    @order_and_summary_bp.response(200, StatusMessageSchema)
    @jwt_required()
    def post(self):
        current_user=user_loader(get_jwt_identity())
        cart_items = Cart.query.filter_by(user_id=current_user.id).all()
        if not cart_items:
            return {'message':'Your cart is empty. Please add items before placing an order.'},400
        products_with_insufficient_quantity = []
        for cart_item in cart_items:
            if cart_item.quantity > cart_item.product.stock:
                    products_with_insufficient_quantity.append(cart_item.product.name)
        products_string =','.join(products_with_insufficient_quantity)
        if products_with_insufficient_quantity:
            message = f'{products_string} have insufficient Quantity please remove thrm or try less quantity.'
            return {'message':message},422
        total_amount = sum(cart_item.total for cart_item in cart_items)
        num_items = sum(cart_item.quantity for cart_item in cart_items)
        order = Order(
                user_id= current_user.id,
                num_items=num_items,
                total=total_amount
            )
        db.session.add(order)
        db.session.commit()
        for cart_item in cart_items:
            cart_item.product.stock =(cart_item.product.stock)-(cart_item.quantity)
            cart_item.product.sold=(cart_item.product.sold)+(cart_item.quantity)
            db.session.delete(cart_item)
            db.session.commit()
        return{'message':'Order placed successfully!'},200


@order_and_summary_bp.route('/summary', methods=["GET"])
class SummaryResource(MethodView):
    @jwt_required()
    @cache.cached(timeout=15)
    def get(self):
        categories = Category.query.all()
        products = Product.query.all()
        categories_sold = {}
        for category in categories:
            for product in category.products:
                categories_sold[product.category.name] = categories_sold.get(product.category.name, 0) + product.sold
        top_categories = sorted(categories_sold.keys(), key=lambda x: categories_sold[x], reverse=True)[:5]
        top_products = sorted(products, key=lambda x: x.sold, reverse=True)[:5]

        # Creating a single image with two subplots for the bar graphs
        fig, (ax1, ax2) = plt.subplots(2, figsize=(20, 12))

        # Bar Graph for Top categories
        ax1.bar(top_categories, [categories_sold[category] for category in top_categories])
        ax1.set_xlabel('Categories')
        ax1.set_ylabel('Sold Quantity')
        ax1.set_title('Top Categories with Most Sold Products', fontsize=16, pad=20)

        # Bar Graph for Most sold products
        ax2.bar([product.name for product in top_products], [product.sold for product in top_products])
        ax2.set_xlabel('Products')
        ax2.set_ylabel('Sold Quantity')
        ax2.set_title('Top Sold Products', fontsize=16, pad=20)
        plt.tight_layout(pad=4.0)
        summary_image_path = 'static/graph_images/summary.png'
        plt.savefig(summary_image_path)
        plt.close()

        return send_file(summary_image_path, mimetype='image/png')

@order_and_summary_bp.route('/export/products', methods=["GET"])
class ExportResource(MethodView):
    @jwt_required()
    def get(self):
        job = task.UserTriggerd_Job()
        return send_file('products.csv', download_name='products.csv', as_attachment=True)