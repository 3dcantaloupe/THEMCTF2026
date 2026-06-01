from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.serialization import load_pem_public_key
import base64

def encrypt_data(data, public_key):
    return base64.b64encode(
        public_key.encrypt(
            data.encode(),
            padding.OAEP(
                mgf=padding.MGF1(algorithm=hashes.SHA256()),
                algorithm=hashes.SHA256(),
                label=None
            )
        )
    ).decode()

def main():
    username = input("Enter username: ")
    password = input("Enter password: ")

    with open("rsaPublic.pem", "rb") as key_file:
        public_key = load_pem_public_key(key_file.read())

    encrypted_username = encrypt_data(username, public_key)
    encrypted_password = encrypt_data(password, public_key)

    print("Encrypted Username:", encrypted_username)
    print("Encrypted Password:", encrypted_password)

if __name__ == "__main__":
    main()