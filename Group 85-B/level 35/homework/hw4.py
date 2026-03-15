#4)ფუნქცია იღებს რიცხვს და თუ ის ლუწია, გაორმაგებს, წინააღმდეგ შემთხვევაში 3–ით გაიმრავლებს.
def norm_number(number):
    if number % 2 == 0:
        return number * 2
    else:
        return number * 3
print(norm_number(4))