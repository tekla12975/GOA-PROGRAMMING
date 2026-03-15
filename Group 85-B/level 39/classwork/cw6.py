#გავიგო უარყოფიტის რაოდენობა და დადებითის რაოდენობა.
tuple = (2, -4, 6, -4, 8, -1, -3, 5)
def count_positive_negative(t):
    positive_count = 0
    negative_count = 0
    for num in t:
        if num > 0:
            positive_count += 1
        elif num < 0:
            negative_count += 1
    return positive_count, negative_count
positive, negative = count_positive_negative(tuple)
print("Positive numbers count:", positive)
print("Negative numbers count:", negative)