var choice = prompt("Welcome to Area Calculator! \n Please enter your choice. \n 1.Area of a rectangle \n 2.Area of square \n 3.Area of a triangle \n 4.Area of a Circle")

if (choice == '1') {
    var l = prompt('Enter the length')
    var b = prompt('Enter the breadth')
    var result = Number(l) * Number(b)
    alert('The area is ' + result)
}

if (choice == '2'){
    var s = prompt('Enter the lenght of the side')
    var result = Number(s) * 4
    alert('The area is '+ result)
}

if (choice == '3'){
    var h = prompt('Enter the height')
    var b = prompt('Enter the base')
    var result = Number(h) * Number(b)/2
    alert('The area is '+ result)
}

if (choice == '4'){
    var r = prompt('Enter the radius')
    var result = 3.14*Number(r)*Number(r)
    alert('The area is'+ result)
}
