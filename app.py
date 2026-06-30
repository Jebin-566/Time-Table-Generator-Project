from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__)

DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate():
    data = request.json
    subjects = data["subjects"]

    labs = [s for s in subjects if s["type"] == "lab"]
    theory = [s for s in subjects if s["type"] == "theory"]

    timetable = {}

    for day in DAYS:
        row = [None, None, "BREAK", None, "LUNCH", None, None]
        used_staff = set()

        # LAB assignment (P1–P3 or P4–P5)
        if labs:
            lab = random.choice(labs)
            staff = lab["primary"]
            slot = random.choice(["FIRST", "LAST"])

            if slot == "FIRST":
                for i in [0, 1, 3]:
                    row[i] = {"subject": lab["name"], "staff": staff}
                    used_staff.add(staff)
            else:
                for i in [5, 6]:
                    row[i] = {"subject": lab["name"], "staff": staff}
                    used_staff.add(staff)

        # THEORY assignment
        for i in range(len(row)):
            if row[i] is None:
                sub = random.choice(theory)
                staff = sub["primary"]
                if staff in used_staff:
                    staff = sub["alternative"]
                row[i] = {"subject": sub["name"], "staff": staff}
                used_staff.add(staff)

        final_row = []
        for cell in row:
            if cell == "BREAK":
                final_row.append({"subject": "BREAK", "staff": ""})
            elif cell == "LUNCH":
                final_row.append({"subject": "LUNCH", "staff": ""})
            else:
                final_row.append(cell)

        timetable[day] = final_row

    return jsonify(timetable)

if __name__ == "__main__":
    app.run(debug=True)
