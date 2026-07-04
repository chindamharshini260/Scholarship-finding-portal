def calculate_score(
    student,
    scholarship
):
    score = 0

    if student["category"] in scholarship["category"]:
        score += 30

    if student["income"] <= scholarship["maxIncome"]:
        score += 25

    if student["percentage"] >= scholarship["minPercentage"]:
        score += 25

    if student["course"] in scholarship["course"]:
        score += 20

    return score


student = {
    "category": "OBC",
    "income": 500000,
    "percentage": 85,
    "course": "Diploma"
}

scholarship = {
    "category": [
        "General",
        "OBC",
        "SC",
        "ST"
    ],
    "maxIncome": 800000,
    "minPercentage": 60,
    "course": [
        "Diploma",
        "B.Tech"
    ]
}

result = calculate_score(
    student,
    scholarship
)

print(
    "Scholarship Match Score:",
    result,
    "%"
)