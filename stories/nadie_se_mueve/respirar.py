import sys, os, json; D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D + "/../../engine"); from pausas import pausas
T = pausas(D, {2: .35, 6: .45, 8: .15, 12: .45, 14: .15, 18: .25, 19: .35, 20: 1.15, 22: .35, 24: .6, 27: .45, 28: .25, 29: .35, 31: .35, 33: .25, 34: .5, 36: .45, 37: .2, 38: .25, 39: .6, 40: .9, 41: .8, 42: .7}, 2.9)
json.dump(T, open(D + "/../../remo/src/data/nadie_se_mueve_p1.json", "w"), ensure_ascii=False); print("END", T["END"]); [print(i, l["start"], l["end"], l["text"][:40]) for i, l in enumerate(T["lines"])]
