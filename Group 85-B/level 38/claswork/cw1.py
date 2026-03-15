#1. შექმენით რამე ჩვეულებრივი dictionary, იყოს მაგ. მეგობრის ან ოჯახის წევრის სახელი, გვარი, ასაკი და ერთი ნებისმიერი რამ
person = {
    "name": "Anna",
    "lastname": "Smith",
    "age": 28,
    "hobby": "painting"
}
print(person["name"])



#2. for ლუპის გამოყენებით იგივე dictionary-დან დაპრინტეთ ყველა key
for key in person:
    print(key)

#3. for ლუპის გამოყენებით იგივე dictionary-დან დაპრინტეთ ყველა value
for value in person.values():
    print(value)

#4.აკვანძო სიტყვის გამოყენებით წაშალეთ ერთი key თავისი value-თი
del person["hobby"]
print(person)

#5. ახსნილი ფუნქციის გამოყენებით მთლიანი dictionary-დან ამოშალეთ ერთი ნებისმიერი key
def remove_key(dictionary, key):
    if key in dictionary:
        del dictionary[key]
remove_key(person, "lastname")
print(person)

#6. ახსნილი ფუნქციის გამოყენებით გააპრიალეთ მთლიანი dictionary (წაშალეთ ყველაფერი ;დ)
def clear_dictionary(dictionary):
    dictionary.clear()
clear_dictionary(person)
print(person)

#7. აიღეთ არსებული  dictionary-დან ასაკი, და შეუცვალეთ  მას მნიშვნელობა
person["age"] = 30
print(person)