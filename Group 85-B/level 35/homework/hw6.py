#6) ფუნქცია აბრუნებს სიაში დადებითი რიცხვების რაოდენობას.
def positives(numbers):
    positive_count = 0
    for number in numbers:
        if number > 0:
            positive_count += 1
    return positive_count
print(positives([-10, 12, -3, 4, 5, -6]))