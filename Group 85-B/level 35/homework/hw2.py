#2)დაწერეთ ფუნქცია, რომელიც აბრუნებს "Even" თუ რიცხვი ლუწია, "Odd" თუ კენტია.
def even_or_odd(number):
    if number % 2 == 0:
        return "Even"
    else:
        return "Odd"
print(even_or_odd(4))
print(even_or_odd(7))
print(even_or_odd(10))