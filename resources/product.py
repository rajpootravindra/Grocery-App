from schemas import ProductPutSchema,ProductPostSchema,ProductGetSchema,OptionalQuerySchema,QuerySchema,StatusMessageSchema
from flask_smorest import Blueprint
from flask.views import MethodView
from  models import Product,db,Category
from flask import abort,jsonify
from cache import cache
from sqlalchemy import  func
from flask_jwt_extended import (
    jwt_required
)



Product_bp=Blueprint("Products",__name__,description="Operations on Product")

@Product_bp.route("/products")
class ProductResources(MethodView):
    # GET
    @Product_bp.response(200, ProductGetSchema(many=True))
    @Product_bp.arguments(OptionalQuerySchema, location="query")
    @jwt_required()
    # @cache.cached(timeout=15)
    def get(self, args):
        product_id = args.get('id')
        if product_id:
            product = Product.query.get(product_id)
            if product is not None:
                json_product= ProductGetSchema().dump(product)
                return jsonify(json_product),200
            abort(404)
        else:
            # Fetch all products if neither product_id nor category_id is provided
            products = Product.query.all()
            if products:
                return products
            return {'message': 'No Products found'}, 404


    #POST
    @Product_bp.response(403, StatusMessageSchema)
    @Product_bp.arguments(ProductPostSchema)
    @Product_bp.response(201, StatusMessageSchema)
    @jwt_required()
    def post(self,request_data):
        existing_product=Product.query.filter_by(name=request_data['name']).first()
        if existing_product:
            return {'message':'Product Already exist please choose diffrent name'},403
        product=Product(name=request_data['name'],expiry_date=request_data['expiry_date'],price_per_unit=request_data['price_per_unit'],unit=request_data['unit'],stock=request_data['stock'],category_id=request_data['category_id'])
        db.session.add(product)
        category=Category.query.get(product.category_id)
        category.updated_at=func.now()
        db.session.commit()
        return {'message': 'Product Created Successfully'},201

    #PUT
    @Product_bp.response(200, StatusMessageSchema)
    @Product_bp.response(404, StatusMessageSchema)
    @Product_bp.arguments(ProductPutSchema)
    @jwt_required()
    def put(self, request_data):
        product_id=request_data['id']
        product=Product.query.get(product_id)
        if product:
            product.name=request_data['name']
            if 'expiry_date' in request_data:
                product.expiry_date=request_data['expiry_date']
            if 'price_per_unit' in request_data:
                product.price_per_unit=request_data['price_per_unit']
            if 'stock' in request_data:
                product.stock=request_data['stock']
            if 'category_id' in request_data:
                product.category_id=request_data['category_id']
            db.session.commit()
            return {'message' : 'Product Updated successfully'},200
        return {'message' :'Product not found'},404

    #DELETE
    @Product_bp.response(200, StatusMessageSchema)
    @Product_bp.response(404, StatusMessageSchema)
    @Product_bp.arguments(QuerySchema, location="query")
    @jwt_required()
    def delete(self,args):
        product_id= args.get("id")
        if product_id:
            product = Product.query.get(product_id)
            if product:
                db.session.delete(product)
                db.session.commit()
                return{'message': 'Product Deleted Successfully'},200
            return {'message' :'Product not found'},404