// what are the different data types in javascript
// Primitif

var str = 'halo';
var greetings = 'Hi Guys';
var numeric = 2;


// Non Primitif
// Collection of data in key-value pairs
var obj1 = {
	x: 43,
	y: 'Hello world!',
	z: function () {
		return this.x;
	},
};
// Collection of data as an ordered list
var array1 = [5, 'Hello', true, 4.1];

// Hoisting takes place in the local scope as well
function doSomething() {
	x = 33;
	console.log(x);
	var x;
}

doSomething();
