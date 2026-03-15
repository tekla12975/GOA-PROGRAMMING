#1. შექმენით dictionary მაგ. მოსწავლეზე (სახელი, გვარი, ასაკი, საგანი)
student = {
    "first_name": "Giorgi",
    "last_name": "Beridze",
    "age": 20,
    "subject": "Mathematics",
}
print(student)

#2. for ლუპით დაბეჭდეთ ყველა key
for key in student:
    print(key)

#3. for ლუპით დაბეჭდეთ ყველა value
for value in student.values():
    print(value)

#4. შეცვალეთ ასაკი
student["age"] = 21
print(student)

#5. წაშალეთ საგანი
del student["subject"]
print(student)

#6. სრულად გაასუფთავეთ dictionary
def clear_dictionary(dictionary):
    dictionary.clear()
clear_dictionary(student)
print(student)

#7. pop()-ით წაშალეთ გვარი
student = {
    "first_name": "Giorgi",
    "last_name": "Beridze",
    "age": 20,
    "subject": "Mathematics",
}
student.pop("last_name")
print(student)

#8. რა არის key
keys = student.keys()
print(keys)

#9. რა არის value
values = student.values()
print(values)


#10. რა განსხვავებაა dictionary-ს და list-ს შორის.
# Dictionary არის key-value წყვილების კოლექცია, სადაც თითოეული ელემენტი იდენტიფიცირდება უნიკალური გასაღებით (key).
# List არის ელემენტების შეკრებილობა, რომელიც ინახავს ელემენტებს თანმიმდევრულად და თითოეული ელემენტი იდენტიფიცირდება ინდექსით.

#11. რა განსხვავებაა dictionary-ს და set-ს შორის).
#Dictionary ინახავს მონაცემებს გასაღები-მნიშვნელობის (key:value) სახით, ხოლო set ინახავს უბრალოდ უნიკალურ ელემენტებს გასაღებების გარეშე.


