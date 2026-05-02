
from app.database import SessionLocal
from app.models import User
from app.utils.security import hash_password

db = SessionLocal()

new_user = User(
    email="anu@yourcompany.com",
    password_hash=hash_password("123456"),
    role="Admin",
    is_active=True
)

db.add(new_user)
db.commit()
db.close()

from app.database import SessionLocal
from app.models import User
from app.utils.security import hash_password

db = SessionLocal()

new_user = User(
    email="anu@yourcompany.com",
    password_hash=hash_password("123456"),
    role="Admin",
    is_active=True
)

db.add(new_user)
db.commit()
db.close()

print("User created successfully ")