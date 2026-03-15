#3)ფუნქცია იღებს სიას რიცხვებისგან და აბრუნებს მხოლოდ დადებითების ჯამს.()
def sum(numbers):
    positive_sum = 0
    for number in numbers:
        if number > 0:
            positive_sum += number
    return positive_sum
print(sum([-10, 12, -3, 4, 5, -6]))
