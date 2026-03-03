from flask import Flask
from flask import render_template, request

app = Flask(__name__)

@app.route("/")
@app.route("/home")
def home():
    return render_template("home.html")

@app.context_processor

def inject_pagename():
    # expose a `pagename` variable derived from the request path
    # strip leading slash so "/hello/hi" becomes "hello/hi"
    return {"pagename": request.path.lstrip("/")}


@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404

if __name__ == "__main__":
    app.run(debug=True)