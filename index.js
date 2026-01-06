// -----------> task 1= Create a web-page that asks for a input and outputs it.

// let result = prompt("Enter a number:", ["type here"]);
// alert(result);

// let result2 = confirm("Are you sure?");
// alert(result);

// let apple = "32";
// let orange = "4";
// console.log(+apple + +orange);

// -----------> task 2 conversion.
// "" + 1 + 0;
// "" - 1 + 0;
// true + false;
// 6 / "3";
// let a = "2" * "3";
// console.log(a);

// let b = 4 + 5 + "px";
// console.log(b);
// let c = "$" + 4 + 5;
// console.log(c);
// "4" - 2;
// let d = "4px" - 2;
// console.log(d);

// let e = "  -9  " + 5;
// console.log(e);
// let f = "  -9  " - 5;
// console.log(f);

// let g = null + 1;
// console.log(g);
// let h = undefined + 1;
// console.log(h);
// let i = " \t \n" - 2;
// console.log(i);

// let a = "2" > 11;
// console.log(a);
// console.log(typeof null);
// let b = undefined == null;
// console.log(b);
// let c = undefined === null;
// console.log(c);
// let d = null == "\n0\n";
// console.log(d);
// let e = null === +"\n0\n";
// console.log(e);

// if ("0") {
//   alert("Hello");
// }

// let message;

// if (login == 'Employee') {
//   message = 'Hello';
// } else if (login == 'Director') {
//   message = 'Greetings';
// } else if (login == '') {
//   message = 'No login';
// } else {
//   message = '';
// }

// let message =
//   login == "Employee"
//     ? "Hello"
//     : login == "Director"
//     ? "Greetings"
//     : login == ""
//     ? "No login"
//     : "";

// alert(alert(1) || 2 || alert(3));
// let a = prompt("Enter number greater than 100", "");
// while (a !== null && a <= 100) {
//   a = prompt("Enter number greater than 100", "");
// }

// function ask(question, yes, no) {
//   if (confirm(question)) yes();
//   else no();
// }

// ask(
//   "Do you agree?",
//   function() { alert("You agreed."); },
//   function() { alert("You canceled the execution."); }
// );

// let ask = (question, yes, no) => {
//   if (confirm(question)) yes();
//   else no();
// };

// ask(
//   "Do you agree?",
//   () => alert("You agreed."),
//   () => alert("You canceled the execution.")
// );

// -------------> objects

let arr = ["a", "b"];

arr.push(function () {
  alert(this);
});

arr[2]();
