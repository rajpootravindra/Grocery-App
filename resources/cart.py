from models import db,Product,Cart,user_loader
from schemas import  StatusMessageSchema,CartGetSchema,QuerySchema
from flask_smorest import Blueprint
from flask.views import MethodView
from flask import  jsonify
from flask_jwt_extended import (
    get_jwt_identity,
    jwt_required,
)




cart_bp = Blueprint("Cart_Items", __name__, description="Oprations on Cart")



@cart_bp.route("/getCartItems", methods=['GET'])
class GetCartItemsResource(MethodView):
    @cart_bp.response(200,CartGetSchema(many=True))
    @cart_bp.response(404, StatusMessageSchema)
    @jwt_required()
    def get(self):
        current_user = user_loader(get_jwt_identity())
        cart_items = Cart.query.filter_by(user_id=current_user.id).all()
        if cart_items:
                serialized_cart_items = CartGetSchema(many=True).dump(cart_items)
                print(serialized_cart_items)
                return jsonify(serialized_cart_items),200
        return {'message': 'items not found'}, 404



@cart_bp.route("/addToCart", methods=["POST"])

class AddToCartResource(MethodView):
    @cart_bp.arguments(QuerySchema)
    @cart_bp.response(200, StatusMessageSchema)
    @cart_bp.response(401, StatusMessageSchema)
    @jwt_required()
    def post(self,data):
            current_user=user_loader(get_jwt_identity())
            product_id=data.get("id")
            product = Product.query.get_or_404(product_id)
            cart_item = Cart.query.filter_by(product_id=product_id,user_id=current_user.id).first()
            if cart_item and cart_item.product_id == product.id:
                cart_item.quantity += 1
                cart_item.total += 1 * product.price_per_unit
                db.session.commit()
                return {'message':'Product Already in Cart. Quantity increased by 1 successfully! View Cart for Checkout.'},200
            else:
                quantity = 1
                total = quantity * product.price_per_unit
                new_item = Cart(user_id=current_user.id, product_id=product_id, quantity=quantity, total=total)
                db.session.add(new_item)
                db.session.commit()
                return {'message':'Product Added to Cart Successfully! View Cart for Checkout.'},200


@cart_bp.route("/removeFromCart",  methods=["DELETE"])

class RemoveFromCartResource(MethodView):
    @cart_bp.arguments(QuerySchema,location="query")
    @cart_bp.response(200, StatusMessageSchema)
    @jwt_required()
    def delete(self,args):
        cart_item_id = args.get('id')
        cart_item = Cart.query.get_or_404(cart_item_id)
        db.session.delete(cart_item)
        db.session.commit()
        return {'message':'item removed Successfully!'},200

@cart_bp.route("/cart/updateQuantity/<cart_item_id>",methods=["PUT"])

class UpdateQuantityCartResource(MethodView):
    @cart_bp.arguments(QuerySchema,location="query")
    @cart_bp.response(200, StatusMessageSchema)
    @jwt_required()
    def put(self,data):
        cart_item_id = data.get('id')
        cart_item = Cart.query.get_or_404(cart_item_id)
        db.session.delete(cart_item)
        db.session.commit()
        return {'message':'Quantity updated Successfully!'},200

