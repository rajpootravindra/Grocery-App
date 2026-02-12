
from flask_security import  UserMixin
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.sql import  func
from datetime import datetime


db = SQLAlchemy()

def user_loader(user_id):
    if User.query.get(int(user_id)) is not None:
        return User.query.get(int(user_id))
    else:
        return None


class User(db.Model, UserMixin):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), nullable=False)
    password = db.Column(db.String(20), nullable=False)
    role = db.Column(db.String(20),default='user')



    categories=db.relationship('Category',backref='author',cascade='all,delete')
    cart_items=db.relationship('Cart',backref='author',cascade='all,delete')
    orders=db.relationship('Order',backref='author',cascade='all,delete')

    def __repr__(self):
        return f"User({self.email})"

    def get_id(self):
        return str(self.id)  # Return a string representation of the user's ID

    def is_authenticated(self):
        return True  # All users are authenticated

    def is_active(self):
        return True  # All users are considered active

    def is_anonymous(self):
        return False  # Regular users are not anonymous


class Category(db.Model):
    id=db.Column(db.Integer,primary_key=True)
    name =db.Column(db.String(120),nullable=False)
    updated_at = db.Column(db.DateTime(timezone=True), default=func.now(), onupdate=func.now(), nullable=False)
    manager_id=db.Column(db.Integer,db.ForeignKey('user.id',ondelete="CASCADE"),nullable=False)

    products=db.relationship('Product',backref='category',cascade='all,delete')

    def __repr__(self):
        return f"Category({self.name})"



class Product(db.Model):
    id = db.Column(db.Integer,primary_key=True)
    category_id = db.Column(db.Integer,db.ForeignKey('category.id',ondelete="CASCADE"),nullable=False)
    name = db.Column(db.String(120),nullable=False)
    expiry_date = db.Column(db.String(120),nullable=True)
    price_per_unit=db.Column(db.Float,nullable=False)
    unit=db.Column(db.String(20),default='pcs')
    stock=db.Column(db.Integer,nullable=False)
    sold=db.Column(db.Integer,default=0)

    cart_items=db.relationship('Cart',backref='product',cascade='all,delete')

    def __repr__(self):
        return f"Product({self.name})"

class  CategoryRequest(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String, nullable=False)
    request_type=db.Column(db.String(120), nullable=True)
    category_id= db.Column(db.Integer, nullable=True)
    manager_id = db.Column(db.Integer, db.ForeignKey('user.id', ondelete="CASCADE"), nullable=False)
    status = db.Column(db.String(20),default="Pending")
    sended_on=db.Column(db.DateTime,default=datetime.now().replace(second=0, microsecond=0))

    def __repr__(self):
        return f"Request('{self.id}')"

class  SignUpRequest(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String, nullable=False)
    password=db.Column(db.String(120), nullable=True)
    status = db.Column(db.String(20),default="Pending")
    sended_on=db.Column(db.DateTime, default=datetime.now().replace(second=0, microsecond=0))

    def __repr__(self):
        return f"Request('{self.id}')"

class Cart(db.Model):
    id = db.Column(db.Integer,primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id', ondelete="CASCADE"), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey('product.id', ondelete="CASCADE"), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)
    total = db.Column(db.Float, nullable=False)

    def __repr__(self):
        return f"Cart('{self.id}')"



class Order(db.Model):
    id = db.Column(db.Integer,primary_key=True)
    user_id = db.Column(db.Integer,db.ForeignKey('user.id',ondelete="CASCADE"),nullable=False)
    num_items = db.Column(db.Integer, nullable=False)
    total = db.Column(db.Float, nullable=False)
    placed_on = db.Column(db.DateTime, default=datetime.now().replace(second=0, microsecond=0))

    def __repr__(self):
        return f"Order('{self.id}')"




