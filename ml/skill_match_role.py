# ml/skill_matcher.py

SKILL_WEIGHTS = {
    "must": 3,
    "good": 2,
    "bonus": 1
}

def skill_match_score(user_skills, role_skill_map):
    """
    user_skills: list of skills user knows
    role_skill_map:
    {
        "must": set(...),
        "good": set(...),
        "bonus": set(...)
    }
    """

    user_skills = set(user_skills)
    score = 0
    max_score = 0

    for category, skills in role_skill_map.items():
        weight = SKILL_WEIGHTS[category]
        max_score += len(skills) * weight
        score += len(user_skills & skills) * weight

    return round(score / max_score, 2) if max_score else 0.0


def get_ordered_missing_skills(user_skills, role_skill_map):
    """
    Returns missing skills in priority order:
    must → good → bonus
    """

    user_skills = set(user_skills)
    missing = []

    missing.extend(role_skill_map["must"] - user_skills)
    missing.extend(role_skill_map["good"] - user_skills)
    missing.extend(role_skill_map["bonus"] - user_skills)

    return list(missing)
