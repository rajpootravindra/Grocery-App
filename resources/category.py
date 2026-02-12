from schemas import  CategoryPostSchema,CategoryPutSchema,OptionalQuerySchema,QuerySchema,CategoryGetSchema,StatusMessageSchema
from flask_smorest import Blueprint
from flask.views import MethodView
from  models import Category,db,Product
from flask import abort,jsonify
from models import user_loader
from sqlalchemy import desc
from cache import cache
from flask_jwt_extended import (
    get_jwt_identity,
    jwt_required
)



Category_bp=Blueprint("Categories",__name__,description="Operations on Categories")

#getting all categories or one

@Category_bp.route("/categories")
class CategoryResource(MethodView):
    # GET
    @Category_bp.response(200, CategoryGetSchema(many=True))
    @Category_bp.arguments(OptionalQuerySchema, location="query")
    @jwt_required()
    # @cache.cached(timeout=15)
    def get(self,args):
        category_id= args.get('id')
        if category_id:
            category=Category.query.get(category_id)
            if category is not None:
                jsonCat= CategoryGetSchema().dump(category)
                return jsonify(jsonCat),200
            abort(404)
        else:
            categories=Category.query.all()
            if categories:
                jsonCatetories=CategoryGetSchema(many=True).dump(categories)
                return jsonCatetories,200
            return {'message': 'No Category found'},404

    #POST creating new category
    @Category_bp.arguments(CategoryPostSchema)
    @Category_bp.response(400, StatusMessageSchema)
    @Category_bp.response(201, StatusMessageSchema)
    @jwt_required()
    def post(self,request_data):
        current_user = user_loader(get_jwt_identity())
        existing_category=Category.query.filter_by(name=request_data['name']).first()
        if existing_category:
            return {'message':'Category Already exist please choose diffrent name'},400
        category = Category(name=request_data['name'],manager_id=current_user.id)
        db.session.add(category)
        db.session.commit()
        return {'message':'Category Created Successfully !'},201

    #PUT Updating category
    @Category_bp.response(200, StatusMessageSchema)
    @Category_bp.response(403, StatusMessageSchema)
    @Category_bp.response(404, StatusMessageSchema)
    @Category_bp.arguments(CategoryPutSchema)
    @jwt_required()
    def put(self,request_data):
        category_id=request_data['id']
        category=Category.query.get(category_id)
        existing_category=Category.query.filter_by(name=request_data['name']).first()
        if existing_category:
            return {'message':'Category Already exist please choose diffrent name'},403
        if category:
            category.name= request_data['name']
            db.session.commit()
            return {'message':'Category Updated Successfully!'},200
        else:
            return{'message': 'Category not found'},404

    #DELETE deleting category
    @Category_bp.response(200, StatusMessageSchema)
    @Category_bp.response(404, StatusMessageSchema)
    @Category_bp.arguments(QuerySchema, location="query")
    @jwt_required()
    def delete(self,args):
        category_id= args.get('id')
        category=Category.query.get(category_id)
        if category:
            db.session.delete(category)
            db.session.commit()
            return{'message': 'Category Deleted Successfully!'},200
        else:
            return{'message': 'Category not Found'},404