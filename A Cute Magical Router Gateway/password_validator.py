import os
import datetime
import logging
from flask import Flask, request, jsonify
from flask_cors import CORS
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.serialization import load_pem_private_key, load_pem_public_key
import base64
import time

os.makedirs("logs", exist_ok=True)
log_filename = os.path.join("logs", datetime.datetime.now().strftime("%Y-%m-%d_%H-%M-%S.log"))
logging.basicConfig(
    filename=log_filename,
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logging.info("Password validator service started")

app = Flask(__name__, static_folder='dist', static_url_path='')

@app.route('/')
def index():
    return app.send_static_file('index.html')
CORS(app)

# load RSA keys from files
with open("rsaPrivate.pem", "rb") as key_file:
    private_key = load_pem_private_key(key_file.read(), password=None)

with open("rsaPublic.pem", "rb") as key_file:
    public_key = load_pem_public_key(key_file.read())


ENCRYPTED_USERNAME = "C/IDpnkk/6j9tcjoAEjOkUTD5MzN2pwodc2bMFxP06WOl6bpxdyQek+QDtagC49/BJMv1BdiEQWmIaed2HWaGgAftZdNzCou8g/++zd69JpQ3Y2PcwMPsoxA25Xh79cleg9NkYB7wzfLz5mW9Q60ahgp6rXtw2Wwo1Fe0p+tJ1gZuacvcZLNvDi/Uawvs9VzXiNcR2xgaZxd30cuiGq35c0H/GM2BY9uIl1cPgwlHpzLF5DWoO3jW7jml7BD8k3BCvLasyDbADbyO4sdOZi/iOPwHQaF8rohJy3SwEJ0ZWpG3KbQlRdOz9j9zg2y+oi4/EHvHMFez0vbertXoVL50A=="
ENCRYPTED_PASSWORD = "YBsxKhN76RxLQ/JMTKnjEryxXb9kZ8dlhyD/LAg8FDQizjBFuLdaP7gquqfHA1QoZpcnO0joMqgLasv0NZNKxBxoXXYua+cVL2kcZ71fo0opVPo2FIaqumLaQ1xizXUn5nJrPZmrQyuJz45Ei8+1CwyXMoEnlW/dvVde0vtoHzpFuyHRSO3rK9ndBt6cuAZXx7g82IeWBFY77LTCGUgOCZZUP8HvJq6DZE/3V3B3MglYtO/SSGWlYrf09vBS8bt5Bipmt7obclzYYbPU6xQ5LzD9BoYh7O+6PMIRJbFauihe06mDm52ODAdmw2Cw2i+DeLXTnSAyIDhno1I7MnDhxw=="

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

def decrypt_data(encrypted_data, private_key):
    return private_key.decrypt(
        base64.b64decode(encrypted_data),
        padding.OAEP(
            mgf=padding.MGF1(algorithm=hashes.SHA256()),
            algorithm=hashes.SHA256(),
            label=None
        )
    ).decode()
    

@app.route('/validate-password', methods=['POST'])
def validate_password():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    client_ip = request.remote_addr

    logging.info(f"Login attempt from IP: {client_ip} | Username: {username} | Password: {password}")

    if(len(username) != 45):
        return jsonify({"success": False, "message": "Invalid username or password"})
    
    time.sleep(1)
    try:
        if username != decrypt_data(ENCRYPTED_USERNAME, private_key):
            return jsonify({"success": False, "message": "Invalid username or password"})

        time.sleep(1)

        if (len(password) != 19):
            return jsonify({"success": False, "message": "Invalid username or password"})

        time.sleep(1)

        if password == decrypt_data(ENCRYPTED_PASSWORD, private_key):
            return jsonify({"success": True, "message": "Login successful"})
        else:
            return jsonify({"success": False, "message": "Invalid username or password"})
    except Exception as e:
        logging.error(f"Error during decryption: {e}")
        return jsonify({"success": False, "message": "Error during decryption: " + str(e)})

@app.route('/flag')
def get_flag():
    return jsonify({"flag": os.environ.get('FLAG', 'THEM?!CTF{5l0w_4nd_5734dy_l34k5_7h3_fl4g}')})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)