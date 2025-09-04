from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import random, string, webbrowser, threading

class RandomStringGenerator:
    def __init__(self):
        self.counter = 0
        self.app = Flask(__name__, static_folder=".", static_url_path="")
        CORS(self.app)
        self.setup_routes()
    
    def setup_routes(self):
        @self.app.route("/")
        def serve_index():
            return send_from_directory(".", "index.html")

        @self.app.route("/random-string")
        def random_string():
            self.counter += 1
            result = ''.join(random.choices(string.ascii_letters + string.digits, k=10))
            result += " :)" if result[-1].isdigit() else " :("
            return jsonify({"string": result, "counter": self.counter})
        
        @self.app.route("/counter")
        def get_counter():
            return jsonify({"counter": self.counter})
        
        @self.app.route("/reset-counter")
        def reset_counter():
            self.counter = 0
            return jsonify({"message": "Counter reset", "counter": self.counter})
    
    def run(self, debug=True, host='127.0.0.1', port=5000):
        # Open browser automatically
        def open_browser():
            webbrowser.open(f"http://{host}:{port}/")
        
        threading.Timer(1.5, open_browser).start()
        self.app.run(debug=debug, host=host, port=port)

if __name__ == "__main__":
    generator = RandomStringGenerator()
    generator.run()
