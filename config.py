import os,secrets
from datetime import timedelta
jwt_key=secrets.token_hex(16)
secret_key = os.urandom(32)

class Config:
    SECRET_KEY = secret_key
    JWT_SECRET_KEY= jwt_key
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=1)
    SQLALCHEMY_DATABASE_URI = 'sqlite:///grocery_store.db'
    SECURITY_PASSWORD_SALT = 'salt'
    PROPAGATE_EXCEPTIONS = False  # Set to False in production
    API_TITLE = "Grocery Store Rest API"
    API_VERSION = "v1"
    OPENAPI_VERSION = "3.0.3"
    OPENAPI_URL_PREFIX = "/"
    OPENAPI_SWAGGER_UI_PATH = "/swagger-ui"
    OPENAPI_SWAGGER_UI_URL = "https://cdn.jsdelivr.net/npm/swagger-ui-dist/"


