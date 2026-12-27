import sys, os, json; D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D + "/../../engine"); from pausas import pausas
T = pausas(D, {0: .1, 1: .35, 3: .3, 5: .1, 6: .35, 8: .3, 9: .25, 10: 1.4, 12: .35, 13: .25, 15: .3, 16: .35, 17: .25, 18: .4, 19: 1.1, 21: .2, 22: .1, 23: .7, 24: .3, 25: .5, 26: .4, 27: .4, 28: .2, 29: .5, 30: .2, 31: .7, 32: .45, 33: .5}, 3.0)
json.dump(T, open(D + "/../../remo/src/data/mercado_medianoche_p1.json", "w"), ensure_ascii=False); print("END", T["END"]); [print(i, l["start"], l["end"], l["text"][:46]) for i, l in enumerate(T["lines"])]
