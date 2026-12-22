Delivery Calculator

Description

A JavaScript program that calculates the final order price, including delivery fees.

Delivery Rules

Delivery is free if the order total is 50 GEL or more.

Members receive free delivery.

Otherwise, delivery costs 2 GEL per kilometer.


Test Cases

Test 1 — Regular Customer

Order Total: 42 GEL

Distance: 6 km

Member: No

Delivery Fee: 12 GEL

Expected Result: 54 GEL


Test 2 — Order Above 50 GEL

Order Total: 60 GEL

Distance: 6 km

Member: No

Delivery Fee: 0 GEL

Expected Result: 60 GEL


Test 3 — Member Customer

Order Total: 42 GEL

Distance: 6 km

Member: Yes

Delivery Fee: 0 GEL

Expected Result: 42 GEL


Error Encountered

Error Type: SyntaxError

Problem: An incorrect comma was used in the if condition.

Solution: Removed the unnecessary comma and used the correct logical operator (||).

Technologies

JavaScript

Node.js


