#1. არის ორი set, set1 = {1, 2, 3, 4, 5}, set2 = {4, 5, 6, 7, 8}, ერთი ფუნქციის გამოყენებით გააერთიანეთ.
set1 = {1, 2, 3, 4, 5}
set2 = {4, 5, 6, 7, 8}
def union_sets(s1, s2):
    return set1.union(set2)
result = union_sets(set1, set2)
print(result)
#2. შექმენით dictionary მაგალითად ოჯახის წევრზე ან მეგობარზე, შემდეგ დაპრინტეთ სათითაოდ ყველა მონაცემი რაც მასში ჩაამატეთ.
person = {
    "name": "Anna",
    "age": 28,
    "city": "Tbilisi",
}
print(person["name"])
print(person["age"])
print(person["city"])