from flask import Flask, render_template, request, jsonify, redirect, url_for

app = Flask(__name__)

families = []

# -------------------------
# HOME ROUTES
# -------------------------

@app.route('/')
def home():
    return render_template('index.html')


@app.route('/login')
def login():
    return render_template('login.html')


@app.route('/register')
def register():
    return render_template('register.html')


# -------------------------
# SIGNUP
# -------------------------

@app.route('/signup', methods=['POST'])
def signup():
    username = request.form['username']
    password = request.form['password']

    parent_name = request.form['parent_name']
    partner_name = request.form.get('partner_name')

    if len(password) < 6:
        return "Password must contain at least 6 letters."

    if password.startswith('.') or password.endswith('.'):
        return "Password cannot start or end with a full stop."

    if password == username:
        return "Password cannot be same as username."

    members = [parent_name]

    if partner_name:
        members.append(partner_name)

    for key in request.form:
        if key.startswith("child"):
            members.append(request.form[key])

    families.append({
        "username": username,
        "password": password,
        "members": members
    })

    return redirect(url_for('family_select', user=username))


# -------------------------
# SIGNIN
# -------------------------

@app.route('/signin', methods=['POST'])
def signin():
    username = request.form['username']
    password = request.form['password']

    for family in families:
        if family["username"] == username and family["password"] == password:
            return redirect(url_for('family_select', user=username))

    return "Invalid username or password."


# -------------------------
# FAMILY PAGE
# -------------------------

@app.route('/family')
def family_select():
    username = request.args.get('user')

    for family in families:
        if family["username"] == username:
            return render_template(
                'family_select.html',
                members=family["members"],
                user=username
            )

    return "Family not found."


@app.route('/dashboard/<member>')
def dashboard(member):
    return render_template('dashboard.html', user=member)


@app.route('/expenses')
def expenses():
    return render_template('expenses.html')


@app.route('/education')
def education():
    return render_template('education.html')


@app.route('/savings')
def savings():
    return render_template('savings.html')


@app.route('/documents')
def documents():
    return render_template('documents.html')


# -------------------------
# SIMPLE AI (NO API)
# -------------------------

@app.route('/ask-ai', methods=['POST'])
def ask_ai():
    message = request.json.get('message')

    if not message:
        return jsonify({"reply": "Please ask a question."})

    # SIMPLE MOCK AI (no payment, no API)
    reply = f"""
    You asked: {message}

    💡 Suggestion:
    Try budgeting your expenses into needs (50%), wants (30%), and savings (20%).
    This is a safe and simple financial rule for families.
    """

    return jsonify({"reply": reply})


# -------------------------
# RUN APP
# -------------------------

if __name__ == '__main__':
    app.run(debug=True, port=50001)