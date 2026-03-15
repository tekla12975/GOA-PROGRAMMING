#4. რამდენჯერ მეორდება აქ 2
tuple = (2, 2, 2, 2, 2, 2, 700, 5, 3, 1, 2, 5, 6)
def count_num(t, value):
    return t.count(value)
occurrences = count_num(tuple, 2)
print(occurrences)