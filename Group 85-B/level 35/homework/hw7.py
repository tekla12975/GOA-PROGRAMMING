#7) ფუნქცია აბრუნებს რიცხვების ჯამს 1–დან n–მდე
def sum_n(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total
print(sum_n(5))