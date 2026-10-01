import json
import subprocess
import sys
import unittest
from pathlib import Path

import pandas as pd

sys.path.insert(0, str(Path(__file__).parent))

from fetch_eligible import fetch_eligible_colleges
from josaa_predictor import generate_master_predictions
from ranking_engine import generate_personalized_rankings


class RecommendationEngineTests(unittest.TestCase):
    def test_higher_prestige_ranks_first(self):
        data = pd.DataFrame([
            {
                "Institute": "Low Prestige",
                "branch_shortcut": "CSE",
                "degree_type": "BTech",
                "college_state": "MAHARASHTRA",
                "predicted_closing_rank_2026": 10000,
                "Global_Prestige_Index": 10,
                "Global_Branch_Popularity": 90,
                "institute_type": "NIT",
            },
            {
                "Institute": "High Prestige",
                "branch_shortcut": "ECE",
                "degree_type": "BTech",
                "college_state": "MAHARASHTRA",
                "predicted_closing_rank_2026": 10000,
                "Global_Prestige_Index": 100,
                "Global_Branch_Popularity": 90,
                "institute_type": "NIT",
            },
        ])

        result = generate_personalized_rankings(
            data,
            {"branches": [], "home_state": "MAHARASHTRA"},
            {"branch": 0, "prestige": 100, "location": 0},
            8000,
        )

        self.assertEqual(result.iloc[0]["Institute"], "High Prestige")

    def test_gender_and_pwd_rules(self):
        data = pd.DataFrame([
            {
                "Institute": "Neutral",
                "institute_type": "NIT",
                "branch_shortcut": "CSE",
                "degree_type": "BTech",
                "Seat Type": "OPEN",
                "Gender": "Gender-Neutral",
                "college_state": "MAHARASHTRA",
                "Quota": "HS",
                "predicted_closing_rank_2026": 10000,
                "Global_Prestige_Index": 80,
                "Global_Branch_Popularity": 90,
            },
            {
                "Institute": "Female Only",
                "institute_type": "NIT",
                "branch_shortcut": "ECE",
                "degree_type": "BTech",
                "Seat Type": "OPEN",
                "Gender": "Female-only",
                "college_state": "MAHARASHTRA",
                "Quota": "HS",
                "predicted_closing_rank_2026": 10000,
                "Global_Prestige_Index": 70,
                "Global_Branch_Popularity": 80,
            },
            {
                "Institute": "Open PwD",
                "institute_type": "NIT",
                "branch_shortcut": "EE",
                "degree_type": "BTech",
                "Seat Type": "OPEN (PWD)",
                "Gender": "Gender-Neutral",
                "college_state": "MAHARASHTRA",
                "Quota": "HS",
                "predicted_closing_rank_2026": 10000,
                "Global_Prestige_Index": 60,
                "Global_Branch_Popularity": 70,
            },
        ])

        profile = {
            "category": "OPEN",
            "gender": "MALE",
            "home_state": "MAHARASHTRA",
            "pwd": False,
            "ranks": {"main_crl": 0, "main_cat": 8000, "adv_crl": 0, "adv_cat": 0},
        }
        result = fetch_eligible_colleges(data, profile)
        self.assertEqual(set(result["Institute"]), {"Neutral"})

        profile["gender"] = "FEMALE"
        profile["pwd"] = True
        result = fetch_eligible_colleges(data, profile)
        self.assertEqual(
            set(result["Institute"]),
            {"Neutral", "Female Only", "Open PwD"},
        )

    def test_preference_entrypoint_filters_before_ranking(self):
        rows = [
            {
                "Institute": "Eligible",
                "branch_shortcut": "CSE",
                "degree_type": "BTech",
                "Quota": "HS",
                "Seat Type": "OPEN",
                "Gender": "Gender-Neutral",
                "college_state": "MAHARASHTRA",
                "predicted_closing_rank_2026": 10000,
                "institute_type": "NIT",
                "Global_Prestige_Index": 80,
                "Global_Branch_Popularity": 90,
            },
            {
                "Institute": "Female Only",
                "branch_shortcut": "ECE",
                "degree_type": "BTech",
                "Quota": "HS",
                "Seat Type": "OPEN",
                "Gender": "Female-only",
                "college_state": "MAHARASHTRA",
                "predicted_closing_rank_2026": 10000,
                "institute_type": "NIT",
                "Global_Prestige_Index": 100,
                "Global_Branch_Popularity": 90,
            },
            {
                "Institute": "Too Late",
                "branch_shortcut": "EE",
                "degree_type": "BTech",
                "Quota": "HS",
                "Seat Type": "OPEN",
                "Gender": "Gender-Neutral",
                "college_state": "MAHARASHTRA",
                "predicted_closing_rank_2026": 500,
                "institute_type": "NIT",
                "Global_Prestige_Index": 100,
                "Global_Branch_Popularity": 90,
            },
        ]
        script = Path(__file__).with_name("main.py")
        payload = {
            "profile": {
                "mainCategoryRank": 8000,
                "advCategoryRank": 0,
                "category": "OPEN",
                "homeState": "MAHARASHTRA",
                "gender": "MALE",
            },
            "weights": {"branch": 34, "college": 33, "hometown": 33},
            "branches": ["CSE", "ECE"],
            "dataset": rows,
        }
        process = subprocess.run(
            [sys.executable, str(script)],
            input=json.dumps(payload),
            text=True,
            capture_output=True,
            check=True,
        )
        result = json.loads(process.stdout)
        self.assertEqual([row["Institute"] for row in result], ["Eligible"])


if __name__ == "__main__":
    unittest.main()
