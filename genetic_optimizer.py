import os
import random
import numpy as np
import matplotlib
matplotlib.use('Agg')  # Safe for Flask servers
import matplotlib.pyplot as plt
from deap import base, creator, tools, algorithms


class GeneticOptimizer:
    """
    Genetic Algorithm that refines fuzzy-suggested water & fertilizer recommendations.
    """

    def __init__(self, seed=None):
        # Avoid re-creating DEAP classes multiple times
        if not hasattr(creator, "FitnessMax"):
            creator.create("FitnessMax", base.Fitness, weights=(1.0,))
        if not hasattr(creator, "Individual"):
            creator.create("Individual", list, fitness=creator.FitnessMax)

        if seed is not None:
            random.seed(seed)
            np.random.seed(seed)

        self.toolbox = base.Toolbox()
        self.hof = tools.HallOfFame(5)
        self.stats = None
        self.history = []
        self.bounds = None

    # ---------------------- Yield Model ----------------------
    @staticmethod
    def yield_model(water, fertilizer):
        wn = np.clip(water / 100.0, 0.0, 1.0)
        fn = np.clip(fertilizer / 100.0, 0.0, 1.0)
        term1 = 3.0 * wn * (1 - np.exp(-3 * fn))
        term2 = 2.0 * fn * (1 - np.exp(-2 * wn))
        return float(1000.0 * (term1 + term2))

    # ---------------------- Setup ----------------------
    def setup(self, fuzzy_water, fuzzy_fert, search_range_pct=0.25):
        center_w = float(np.clip(fuzzy_water, 0.0, 100.0))
        center_f = float(np.clip(fuzzy_fert if fuzzy_fert > 0 else 0.1, 0.1, 100.0))

        span_w = max(5.0, center_w * search_range_pct)
        span_f = max(1.0, center_f * search_range_pct)

        self.bounds = {
            'water_min': max(0.0, center_w - span_w),
            'water_max': min(100.0, center_w + span_w),
            'fertilizer_min': max(0.1, center_f - span_f),
            'fertilizer_max': min(100.0, center_f + span_f)
        }

        # Attribute generators
        self.toolbox.register("attr_water", random.uniform, self.bounds['water_min'], self.bounds['water_max'])
        self.toolbox.register("attr_fert", random.uniform, self.bounds['fertilizer_min'], self.bounds['fertilizer_max'])

        # Individual & population
        self.toolbox.register("individual", tools.initCycle, creator.Individual,
                              (self.toolbox.attr_water, self.toolbox.attr_fert), n=1)
        self.toolbox.register("population", tools.initRepeat, list, self.toolbox.individual)

        # Operators
        self.toolbox.register("mate", tools.cxBlend, alpha=0.4)
        self.toolbox.register("mutate", self._mutate_bounded,
                              water_bounds=(self.bounds['water_min'], self.bounds['water_max']),
                              fertilizer_bounds=(self.bounds['fertilizer_min'], self.bounds['fertilizer_max']),
                              indpb=0.25)
        self.toolbox.register("select", tools.selTournament, tournsize=3)

        # Stats
        self.stats = tools.Statistics(lambda ind: ind.fitness.values[0])
        self.stats.register("avg", np.mean)
        self.stats.register("std", np.std)
        self.stats.register("min", np.min)
        self.stats.register("max", np.max)

        self.fuzzy_water_target = center_w
        self.fuzzy_fert_target = center_f
        self.toolbox.register("evaluate", self._evaluate)

    # ---------------------- Fitness ----------------------
    def _evaluate(self, individual):
        water, fert = float(individual[0]), float(individual[1])
        if water < 0 or fert < 0:
            return (-1e6,)

        w_range = (self.bounds['water_max'] - self.bounds['water_min'] + 1e-6)
        f_range = (self.bounds['fertilizer_max'] - self.bounds['fertilizer_min'] + 1e-6)
        cw = 1.0 - min(abs(water - self.fuzzy_water_target) / w_range, 1.0)
        cf = 1.0 - min(abs(fert - self.fuzzy_fert_target) / f_range, 1.0)
        closeness = 0.6 * cw + 0.4 * cf

        yield_score = self.yield_model(water, fert)

        penalty = 0.0
        if water > 0.95 * self.bounds['water_max']:
            penalty -= 0.5 * (water - 0.95 * self.bounds['water_max'])
        if fert > 0.95 * self.bounds['fertilizer_max']:
            penalty -= 0.5 * (fert - 0.95 * self.bounds['fertilizer_max'])

        balance_bonus = -abs((water / max(1.0, self.bounds['water_max'])) -
                             (fert / max(1.0, self.bounds['fertilizer_max'])))

        fitness = yield_score * (0.8 * closeness + 0.2) + penalty * 10.0 + balance_bonus * 20.0
        return (float(fitness),)

    # ---------------------- Mutation ----------------------
    def _mutate_bounded(self, individual, water_bounds, fertilizer_bounds, indpb):
        if random.random() < indpb:
            individual[0] = np.clip(individual[0] + random.gauss(0, 0.12 * (water_bounds[1] - water_bounds[0])), *water_bounds)
        if random.random() < indpb:
            individual[1] = np.clip(individual[1] + random.gauss(0, 0.12 * (fertilizer_bounds[1] - fertilizer_bounds[0])), *fertilizer_bounds)
        return (individual,)

    # ---------------------- Optimize ----------------------
    def optimize(self, generations=40, pop_size=40, visualize=False):
        if self.bounds is None:
            raise RuntimeError("Call setup(fuzzy_water, fuzzy_fert, ...) before optimize()")

        pop = self.toolbox.population(n=pop_size)
        pop, log = algorithms.eaSimple(pop, self.toolbox, cxpb=0.7, mutpb=0.3, ngen=generations,
                                       stats=self.stats, halloffame=self.hof, verbose=False)

        self.history = [entry['max'] for entry in log]
        best = self.hof[0]
        best_w, best_f = float(best[0]), float(best[1])
        best_fit = float(best.fitness.values[0])

        if visualize:
            os.makedirs('visualizations', exist_ok=True)
            plt.figure(figsize=(8,4))
            plt.plot(self.history, '-o')
            plt.title("GA Best Fitness per Generation")
            plt.xlabel("Generation")
            plt.ylabel("Best Fitness")
            plt.grid(True)
            plt.savefig('visualizations/ga_progress.png')
            plt.close()

        return {
            "optimized_water": round(best_w, 2),
            "optimized_fertilizer": round(best_f, 2),
            "fitness": round(best_fit, 2),
            "bounds": self.bounds
        }


# ---------------------- Helper Function ----------------------
def optimize_around_fuzzy(fuzzy_water, fuzzy_fert, generations=40, pop_size=40, seed=None, visualize=False):
    ga = GeneticOptimizer(seed=seed)
    ga.setup(fuzzy_water, fuzzy_fert)
    result = ga.optimize(generations=generations, pop_size=pop_size, visualize=visualize)
    result.update({
        "fuzzy_water": round(fuzzy_water, 2),
        "fuzzy_fertilizer": round(fuzzy_fert, 2)
    })
    return result


if __name__ == "__main__":
    fuzzy_w, fuzzy_f = 60.0, 45.0
    out = optimize_around_fuzzy(fuzzy_w, fuzzy_f, generations=20, pop_size=30, seed=42, visualize=True)
    print(out)
