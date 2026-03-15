#10) უნქცია იღებს სტრინგს და აბრუნებს რამდენი 'a' ან 'A' არის მასში.
def count_a_letters(input_string):
    count = 0
    for char in input_string:
        if char == 'a' or char == 'A':
            count += 1
    return count
print(count_a_letters("aAaa"))