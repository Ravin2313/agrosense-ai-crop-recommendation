import numpy as np
import skfuzzy as fuzz
from skfuzzy import control as ctrl

class FuzzyCropAdvisor:
    def __init__(self):
        # ----------------------------
        # Define Fuzzy Variables
        # ----------------------------
        self.rainfall = ctrl.Antecedent(np.arange(0, 401, 1), 'rainfall')
        self.soil_fertility = ctrl.Antecedent(np.arange(0, 11, 1), 'soil_fertility')

        self.water = ctrl.Consequent(np.arange(0, 101, 1), 'water')
        self.fertilizer = ctrl.Consequent(np.arange(0, 101, 1), 'fertilizer')

        # ----------------------------
        # Membership Functions
        # ----------------------------
        # Rainfall
        self.rainfall['low'] = fuzz.trimf(self.rainfall.universe, [0, 0, 150])
        self.rainfall['medium'] = fuzz.trimf(self.rainfall.universe, [100, 200, 300])
        self.rainfall['high'] = fuzz.trimf(self.rainfall.universe, [250, 400, 400])

        # Soil fertility
        self.soil_fertility['poor'] = fuzz.trimf(self.soil_fertility.universe, [0, 0, 4])
        self.soil_fertility['average'] = fuzz.trimf(self.soil_fertility.universe, [2, 5, 8])
        self.soil_fertility['rich'] = fuzz.trimf(self.soil_fertility.universe, [6, 10, 10])

        # Water output
        self.water['low'] = fuzz.trimf(self.water.universe, [0, 0, 40])
        self.water['medium'] = fuzz.trimf(self.water.universe, [30, 50, 70])
        self.water['high'] = fuzz.trimf(self.water.universe, [60, 100, 100])

        # Fertilizer output
        self.fertilizer['low'] = fuzz.trimf(self.fertilizer.universe, [0, 0, 40])
        self.fertilizer['medium'] = fuzz.trimf(self.fertilizer.universe, [30, 50, 70])
        self.fertilizer['high'] = fuzz.trimf(self.fertilizer.universe, [60, 100, 100])

        # ----------------------------
        # Define Improved Rules
        # ----------------------------
        rules = [
            ctrl.Rule(self.rainfall['low'] & self.soil_fertility['poor'], 
                      (self.water['high'], self.fertilizer['medium'])),

            ctrl.Rule(self.rainfall['low'] & self.soil_fertility['average'], 
                      (self.water['high'], self.fertilizer['low'])),

            ctrl.Rule(self.rainfall['low'] & self.soil_fertility['rich'], 
                      (self.water['medium'], self.fertilizer['low'])),

            ctrl.Rule(self.rainfall['medium'] & self.soil_fertility['poor'], 
                      (self.water['medium'], self.fertilizer['high'])),

            ctrl.Rule(self.rainfall['medium'] & self.soil_fertility['average'], 
                      (self.water['medium'], self.fertilizer['medium'])),

            ctrl.Rule(self.rainfall['medium'] & self.soil_fertility['rich'], 
                      (self.water['low'], self.fertilizer['low'])),

            ctrl.Rule(self.rainfall['high'] & self.soil_fertility['poor'], 
                      (self.water['low'], self.fertilizer['high'])),

            ctrl.Rule(self.rainfall['high'] & self.soil_fertility['average'], 
                      (self.water['low'], self.fertilizer['medium'])),

            ctrl.Rule(self.rainfall['high'] & self.soil_fertility['rich'], 
                      (self.water['low'], self.fertilizer['low'])),
        ]

        # ----------------------------
        # Build Control System
        # ----------------------------
        self.system = ctrl.ControlSystem(rules)
        self.simulator = ctrl.ControlSystemSimulation(self.system)

    # ----------------------------
    # Recommendation Method
    # ----------------------------
    def recommend(self, rainfall, soil_fertility):
        """Return recommended water and fertilizer levels"""
        self.simulator.input['rainfall'] = rainfall
        self.simulator.input['soil_fertility'] = soil_fertility

        self.simulator.compute()

        return {
            "water": round(self.simulator.output['water'], 2),
            "fertilizer": round(self.simulator.output['fertilizer'], 2)
        }

# ----------------------------
# Quick Test (Optional)
# ----------------------------
if __name__ == "__main__":
    advisor = FuzzyCropAdvisor()
    samples = [
        (50, 2),     # low rainfall, poor fertility
        (200, 6),    # medium rainfall, rich soil
        (350, 4)     # high rainfall, average fertility
    ]

    for r, f in samples:
        out = advisor.recommend(r, f)
        print(f"Rainfall={r}, Fertility={f} → Water={out['water']}, Fertilizer={out['fertilizer']}")
