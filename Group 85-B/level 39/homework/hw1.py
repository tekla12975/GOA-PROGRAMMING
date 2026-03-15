#1. დაპრინტეთ დადებითი, უარყოფითი რიცხვების და ნულების რაოდენობა კონკრეტული თაფლის გამოყენებით
my_tuple = (2, 2, 2, 2, 2, 2, 700, 5, 3, 1, 2, 5, 6)
positive_count = 0

negative_count = 0
zero_count = 0
for num in my_tuple:
    if num > 0:
        positive_count += 1
    elif num < 0:
        negative_count += 1
    else:
        zero_count += 1
print(f"Positive numbers: {positive_count}")