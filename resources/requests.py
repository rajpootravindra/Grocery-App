from schemas import  SignUpRequestsGetSchema,CategoryRequestsGetSchema,SignUpRequestsPostSchema,CategoryRequestsPostSchema,StatusMessageSchema,SignUpRequestsPutSchema,QuerySchema,CategoryRequestsPutSchema,OptionalQuerySchema
from flask_smorest import Blueprint
from flask.views import MethodView
from cache import cache
from  models import db,CategoryRequest,SignUpRequest,user_loader
from flask import jsonify
from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)



requests_bp=Blueprint("ManagerRequestsAndCategoeyRequests",__name__,description="Operations on Requests send by Manager to the admin")


@requests_bp.route("/CategoryRequests", methods=["GET", "POST","PUT","DELETE"])
class CategoryRequestsResource(MethodView):
    # GET
    @requests_bp.arguments(OptionalQuerySchema,location="query")
    @requests_bp.response(200, CategoryRequestsGetSchema(many=True))
    @jwt_required()
    @cache.cached(timeout=15)
    def get(self,args):
        id=args.get('id')
        current_user=user_loader(get_jwt_identity())
        if id:
            cat_request=CategoryRequest.query.filter_by(id=id).first()
            json_cat_req= CategoryRequestsGetSchema().dump(cat_request)
            return jsonify(json_cat_req),200
        elif (current_user.role =='manager'):
            cat_requests = CategoryRequest.query.filter_by(manager_id=id).all()
            if cat_requests:
                serialized_cat_requests = CategoryRequestsGetSchema(many=True).dump(cat_requests)  
                # Serialize the list of categories
                return jsonify(serialized_cat_requests),200
            return {'message': 'No Category found'}, 404
        cat_requests = CategoryRequest.query.all()
        if cat_requests:
            serialized_cat_requests = CategoryRequestsGetSchema(many=True).dump(cat_requests)  
            # Serialize the list of categories
            return jsonify(serialized_cat_requests),200
        return {'message': 'No Category found'}, 404

    # POST
    @requests_bp.arguments(CategoryRequestsPostSchema)
    @requests_bp.response(201, StatusMessageSchema)
    @jwt_required()
    def post(self, data):
        current_user = user_loader(get_jwt_identity())
        name = data['name']
        request_type = data['request_type']
        category_id = data.get('category_id')
        if category_id is not None:
            new_cat_request = CategoryRequest(
                name=name,
                request_type=request_type,
                category_id=category_id,
                manager_id=current_user.id
            )
            db.session.add(new_cat_request)
            db.session.commit()
            return {'message': 'Request Sent to the Admin Successfully!,Wait for approval'}, 201
        else:
            new_cat_request = CategoryRequest(
                name=name,
                request_type=request_type,
                manager_id=current_user.id
            )
            db.session.add(new_cat_request)
            db.session.commit()
            return {'message': 'Request Sent to the Admin Successfully!,Wait for approval'}, 201



    # PUT
    @requests_bp.arguments(CategoryRequestsPutSchema)
    @requests_bp.response(200, StatusMessageSchema)
    @requests_bp.response(404, StatusMessageSchema)
    @jwt_required()
    def put(self,data):
            id=data['id']
            status=data['status']
            cat_request = CategoryRequest.query.filter_by(id=id).first()
            if cat_request:
                cat_request.status=status
                db.session.commit()
                message= f'{cat_request.status} Successfull!'
                return {'message': message},200
            return {'message': 'No Category found'}, 404

    # Delete
    @requests_bp.arguments(QuerySchema,location="query")
    @requests_bp.response(200, StatusMessageSchema)
    @requests_bp.response(404, StatusMessageSchema)
    @jwt_required()
    def delete(self,args):
            id=args.get('id')
            cat_request = CategoryRequest.query.filter_by(id=id).first()
            if cat_request:
                db.session.delete(cat_request)
                db.session.commit()
                return {'message': 'Request Deleted Successfully'},200
            return {'message': 'No Category found'}, 404



@requests_bp.route("/SignUpRequests")
class SignUpRequestsResource(MethodView):
    # GET
    @requests_bp.response(200, SignUpRequestsGetSchema(many=True))
    @requests_bp.response(404, StatusMessageSchema)
    @jwt_required()
    @cache.cached(timeout=15)
    def get(self):
            signup_requests = SignUpRequest.query.all()
            if signup_requests:
                serialized_signup_requests = SignUpRequestsGetSchema(many=True).dump(signup_requests)
                return jsonify(serialized_signup_requests),200
            return {'message': 'No Request found'}, 404

    # POST
    @requests_bp.arguments(SignUpRequestsPostSchema)
    @requests_bp.response(201, StatusMessageSchema)
    def post(self,data):
                email=data['email']
                password=data['password']
                new_signup_request = SignUpRequest(email=email,password=password)
                db.session.add(new_signup_request)
                db.session.commit()
                return {'message': 'Request Sent to the Admin Successfully!,Wait for aproval'},201


    # PUT
    @requests_bp.arguments(SignUpRequestsPutSchema)
    @requests_bp.response(200, StatusMessageSchema)
    @requests_bp.response(404, StatusMessageSchema)
    @jwt_required()
    def put(self,data):
            id=data['id']
            status=data['status']
            signup_request = SignUpRequest.query.filter_by(id=id).first()
            if signup_request:
                signup_request.status=status
                db.session.commit()
                message= f'{signup_request.status} Successfully!'
                return {'message': message},200
            return {'message': 'No Category found'}, 404

    # Delete
    @requests_bp.arguments(QuerySchema, location="query")
    @requests_bp.response(200, StatusMessageSchema)
    @requests_bp.response(404, StatusMessageSchema)
    @jwt_required()
    def delete(self,args):
            id=args.get('id')
            signup_request = SignUpRequest.query.filter_by(id=id).first()
            if signup_request:
                db.session.delete(signup_request)
                db.session.commit()
                return {'message': 'Request Deleted Successfully'},200
            return {'message': 'No Category found'}, 404
