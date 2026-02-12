from marshmallow import Schema,fields



      #<============ Product Schemas Section =========>

class  ProductGetSchema(Schema):
    id = fields.Int(required=True)
    name = fields.Str(required=True)
    expiry_date=fields.Str(required=True)
    price_per_unit=fields.Int(required=True)
    unit=fields.Str(required=True)
    stock = fields.Int(required=True)
    category_id=fields.Int(required=True)

class ProductPostSchema(Schema):
    name = fields.Str(required=True)
    expiry_date=fields.Str(required=False)
    price_per_unit=fields.Int(required=True)
    unit=fields.Str(required=True)
    stock = fields.Int(required=True)
    category_id=fields.Int(required=True)

class  ProductPutSchema(Schema):
    id= fields.Int(required=True)
    name = fields.Str(required=False)
    expiry_date=fields.Str(required=False)
    price_per_unit=fields.Int(required=False)
    unit=fields.Str(required=False)
    stock = fields.Int(required=False)
    category_id=fields.Int(required=False)


                    #<============ Category schemas Section =========>


class CategoryGetSchema(Schema):
    id = fields.Str(required=True)
    name = fields.Str(required=True)
    manager_id = fields.Int(required=True)
    products = fields.Nested(ProductGetSchema, many=True)

class CategoryPostSchema(Schema):
    name=fields.Str(required=True)

class CategoryPutSchema(Schema):
    id=fields.Int(required=True)
    name=fields.Str(required=True)

                #<============ Cart and order schemas Section =========>

class  CartGetSchema(Schema):
    id = fields.Str(dump_only=True)
    user_id = fields.Int(required=True)
    product = fields.Nested(ProductGetSchema)
    quantity=fields.Int(required=True)
    total = fields.Float(required=True)


class OrderGetSchema(Schema):
    id = fields.Str(dump_only=True)
    num_items=fields.Int(required=True)
    total=fields.Float(required=True)
    placed_on=fields.Str(required=True)
class OrderPostSchema(Schema):
    product_id = fields.Int(required=True)
    num_items=fields.Int(required=True)
    total=fields.Float(required=True)





class  CategoryRequestsGetSchema(Schema):
    id= fields.Int(required=True)
    name = fields.Str(required=True)
    request_type=fields.Str(required=True)
    category_id=fields.Int(required=False)
    manager_id=fields.Int(required=True)
    status=fields.Str(required=True)
    sended_on = fields.Str(required=True)


class  CategoryRequestsPutSchema(Schema):
    id = fields.Int(required=True)
    status=fields.Str(required=True)


class  CategoryRequestsPostSchema(Schema):
    name = fields.Str(required=True)
    request_type=fields.Str(required=True)
    category_id=fields.Int(required=False)


 #<============SignUpRequests Schemas  Section =========>



class  SignUpRequestsGetSchema(Schema):
    id= fields.Int(required=True)
    email = fields.Str(required=True)
    password=fields.Str(required=True)
    status=fields.Str(required=True)
    sended_on = fields.Str(required=True)


class  SignUpRequestsPostSchema(Schema):
    email = fields.Str(required=True)
    password=fields.Str(required=True)
    role=fields.Str(required=True)
class  SignUpRequestsPutSchema(Schema):
    id= fields.Int(required=True)
    status=fields.Str(required=True)

                #<============ Common Schemas Section =========>



class  QuerySchema(Schema):
    id = fields.Str(required=True)


class  OptionalQuerySchema(Schema):
    id = fields.Str(required=False)


class StatusMessageSchema(Schema):
    message=fields.Str(required=True)

                            #<============ Auth schemas Section =========>

class LoginSchema(Schema):
    email=fields.Str(required=True)
    password=fields.Str(required=True)
    role=fields.Str(required=True)

class RegisterSchema(Schema):
    email=fields.Str(required=True)
    password=fields.Str(required=True)
    role=fields.Str(required=False)

class AuthorizationHeaderSchema(Schema):
    Authorization = fields.String(required=True)
