#5) ფუნქცია იღებს სტრინგს და აქრობს ბოლო სიმბოლოს, თუ ის "!" არის.
def remove_mark(s):
    if s.endswith("!"):
        return s[:-1]
    return s
print(remove_mark("Hello World!"))