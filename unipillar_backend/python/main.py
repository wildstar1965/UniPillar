import sys
import json
import pandas as pd

from fetch_eligible import fetch_eligible_colleges
from ranking_engine import generate_personalized_rankings

# =========================================
# READ INPUT
# =========================================
raw_input = sys.stdin.read()
input_data = json.loads(raw_input)

# =========================================
# EXTRACT DATA
# =========================================
profile = input_data.get("profile", {})
weights = input_data.get("weights", {})
branches = input_data.get("branches", [])
dataset = input_data.get("dataset", [])

df = pd.DataFrame(dataset)

# =========================================
# PROFILE NORMALIZATION (FIXED)
# =========================================
main_rank = profile.get("mainCategoryRank") or 0
advanced_rank = profile.get("advCategoryRank") or 0
category = str(profile.get("category", "")).strip()
pwd = "(PWD)" in category.upper()

# =========================================
# USER PREFERENCES (FIXED KEY CONSISTENCY)
# =========================================
user_preferences = {
    "branches": branches,
    "home_state": profile.get("homeState", ""),
}

# =========================================
# WEIGHTS SAFETY CHECK (IMPORTANT)
# =========================================
budget_weights = {
    "branch": weights.get("branch", 34),
    "prestige": weights.get("college", 33),
    "location": weights.get("hometown", 33)
}

# Filter by admission rules before applying preference weights. This prevents
# the ranking stage from recommending seats the profile cannot use.
eligible_df = fetch_eligible_colleges(
    df,
    {
        "category": category,
        "gender": profile.get("gender", ""),
        "home_state": profile.get("homeState", ""),
        "pwd": pwd,
        "ranks": {
            "main_crl": 0,
            "main_cat": main_rank,
            "adv_crl": advanced_rank,
            "adv_cat": advanced_rank,
        },
    },
)

# =========================================
# RUN ENGINE
# =========================================
result = generate_personalized_rankings(
    eligible_df,
    user_preferences,
    budget_weights,
    {"main": main_rank, "advanced": advanced_rank},
)

# =========================================
# OUTPUT
# =========================================
print(result.to_json(orient="records"))