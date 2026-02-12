from schemas import  LoginSchema,StatusMessageSchema,RegisterSchema
from flask import Flask,render_template,jsonify,session
from flask_bcrypt import check_password_hash,Bcrypt
from workers import celery_init_app
from celery.schedules import crontab
from flask_cors import CORS
from cache import cache
from models import User,db,user_loader
from resources.order_and_summary import  order_and_summary_bp
from resources.category import Category_bp
from resources.product import  Product_bp
from resources.cart import  cart_bp
from resources.requests import requests_bp
from flask_smorest import Blueprint,Api
from flask.views import MethodView
from flask_jwt_extended import (
    create_access_token,
    get_jwt_identity,jwt_required,
    JWTManager
)
import task


app = Flask(__name__)
app.config.from_object('config.Config')

# Initialize and configure extensions
db.init_app(app)
cache.init_app(app)
bcrypt = Bcrypt(app)
celery = celery_init_app(app)
CORS(app)
api=Api(app)
jwt = JWTManager(app)


# Register blueprints

api.register_blueprint(Category_bp)
api.register_blueprint(Product_bp)
api.register_blueprint(cart_bp)
api.register_blueprint(order_and_summary_bp)
api.register_blueprint(requests_bp)



# Create database tables if they don't exist
with app.app_context():
    db.create_all()

    # Create an admin user if it doesn't exist
    if not User.query.filter_by(email='admin@gmail.com').first():
        hashed_password = bcrypt.generate_password_hash('12345678')
        new_user = User(email='admin@gmail.com', password=hashed_password,role='admin')
        db.session.add(new_user)
        db.session.commit()



@celery.on_after_finalize.connect
def setup_periodic_tasks(sender, **kwargs):
    # Add the Daily_remainder task
    sender.add_periodic_task(
        crontab(hour=23, minute=24),
        task.Daily_remainder.s()
    )

    # Add the send_monthly_activity_report task (for the first day of every month)
    sender.add_periodic_task(
        crontab(hour=0, minute=0, day_of_month=1),  # First day of the month at midnight
        task.send_monthly_activity_report.s(),
    )










auth_bp = Blueprint("Authentication", __name__, description="User Authentication")



@auth_bp.route("/register", methods=['POST'])
class UserRegistrationResource(MethodView):
    @auth_bp.arguments(RegisterSchema)
    @auth_bp.response(400, StatusMessageSchema)
    @auth_bp.response(201, StatusMessageSchema)
    def post(self,data):
            if not User.query.filter_by(email=data.get('email')).first():
                    hashed_password = bcrypt.generate_password_hash(data.get('password')).decode('utf-8')
                    new_user = User(email=data.get('email'), password=hashed_password, role=data.get('role'))
                    db.session.add(new_user)
                    db.session.commit()
                    return {"message": "User registered successfully"}, 201
            return {"message": "email already exists"}, 400



@auth_bp.route("/login" , methods=['GET','POST'])
class UserLoginResource(MethodView):
    @auth_bp.arguments(LoginSchema)
    @auth_bp.response(401, StatusMessageSchema)
    @auth_bp.response(200, StatusMessageSchema)
    def post(self,data):
            email = data.get('email')
            password = data.get('password')

            if not email or not password:
                return jsonify({'status': 'error', 'message': 'Please provide email and password'}), 400

            user = User.query.filter_by(email=email).first()

            if user:
                if check_password_hash(user.password,password):
                    access_token = create_access_token(identity=user.id)
                    session['user_id'] = user.id
                    return jsonify({'status': 'success', 'message': 'User logged in successfully', 'access_token': access_token, 'role' : user.role}), 200
                else:
                    return jsonify({'status': 'error', 'message': 'Invalid credentials'}), 401
            else:

                return jsonify({'status': 'error', 'message': 'User not found'}), 401

@auth_bp.route('/check_login', methods=['GET'])
class UserChekLoginResource(MethodView):
    @jwt_required()
    def get(self):
        current_user=user_loader(get_jwt_identity())
        if current_user:
            return jsonify({'status': 'success', 'message': 'User is logged in', 'role':current_user.role}), 200
        else:
            return jsonify({'status': 'error', 'message': 'User is not logged in'}), 401

# @auth_bp.route("/getUser")
# 
# class GetUserResource(MethodView):
#     @auth_bp.arguments(AuthorizationHeaderSchema)
#     # @auth_bp.response(401, StatusMessageSchema)
#     # @auth_bp.response(200, StatusMessageSchema)
#     def get(self):
#         current_user = user_loader(get_jwt_identity())
#         return current_user

api.register_blueprint(auth_bp)

@app.route("/")
def login_register_page():
    return render_template('index.html')

if __name__ =='__main__':
    app.run(debug=True)


