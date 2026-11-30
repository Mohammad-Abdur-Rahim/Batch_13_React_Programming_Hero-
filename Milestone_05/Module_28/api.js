// Api realated .....

const person = {
    fName : 'Mohhamad Rahim',
    age : 25,
    friends : ['Asif','Rakib','Rayhan'],
    married : false,
    money: 900900,
};
console.log('1st print Object :', person , typeof(person));  // 1st only Object Format........ 
//JSON = javaScript Object Notation
//obj convert json =====     JSON.stringyfy     type ==string///

const personjson = JSON.stringify(person);
console.log('2nd obj to json :',personjson , typeof(personjson));  // 2nd Object to JSON Format........ 

const personString = JSON.parse(personjson);
console.log('3rd json to obj :',personString,typeof(personString));  // 3rd JSON to Object convert .....