// function add(a,b){
//     return a+b;
// }

// var add=function(a,b){
//     return a+b;
// }

//  var add=(a,b)=>{return a+b
//  };

// var add=(a,b)=>a+b;
// var result =add(2,3);
// console.log("The result of adding 2 and 3 is: " + result);

// (function(){
//   console.log("sneha is added");
// })();

////general way to write callback functions////

// function callback(){
//     console.log("This is a callback function");
// }

// const add=function(a,b,callback){
//   var result=a+b;
//   console.log("result " + result);

//   callback();
// }

// add(3,4,callback);

///shorter way to write callback function///
// const add=(a,b,sneha)=>{
//   var result=a+b;
//   console.log("result " + result);

//   sneha();
// }

// add(2,3,function(){
//   console.log("add cmpltd");
// });


//fs library is used to read and write files in nodejs
//os library is used to get information about the operating system
// var os = require('os');
// var fs = require('fs');

// var user=os.userInfo();
// console.log(user);

// fs.appendFile('greetings.txt', 'Hello ' + user.username + '!', (err) => {
//   if (err) {
//     console.log('Error:', err);
//   } else {
//     console.log('File created');
//   }
// });

// console.log(os);

//more functionality of node js
// const notes=require('./notes.js');
// console.log('server is loading...');


// var age=notes.age;
// var result=notes.addNumbers(5,6);
// console.log('The result of adding 5 and 6 is: ' + result);
// console.log(age);

//loadash
// const _ = require('lodash');
// var data=[1,2,3,4,5,5,7,10,9,10];
// var filter=_.uniq(data);
// console.log(filter);


//mongoose connection
const express = require('express');
const app = express();
require('./db');

const bodyParser = require('body-parser');
app.use(bodyParser.json());//parse the data coming from the request body and stores it in req.body

const Person = require('./models/Person');
const MenuItem = require('./models/MenuItem');

app.get('/', (req, res) => {
    res.send("welcome to node js");
})

app.post('/person', async (req, res) => {
    try {
        const data = req.body;//asuming the request body contains the person data in json format
        const newPerson = new Person(data);//create a new person document using the mongoose model

        //save the new person to the database
        const response = await newPerson.save();
        console.log("data saved");
        res.status(200).json(response);//send the saved person document as the responsenode index.js

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal server error' });
    }

})



//Get method to get the prson data from the database
app.get('/persons', async (req, res) => {
    try {
        const data = await Person.find();//fetch all person documents from the database
        console.log("data saved");
        res.status(200).json(data);//send the fetched person documents as the response
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
})

//lets do same for menuItem as of person
app.post('/menuitem', async (req, res) => {
    try {
        const data = req.body;
        const newMenuItem = new MenuItem(data);

        //save newMenuItem to database
        const response = await newMenuItem.save();
        console.log("menu item saved");
        res.status(200).json(data);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal server error' });
    }
})

//get method to get menu items from database
app.get('/menuitems', async (req, res) => {
    try {
        const data = await MenuItem.find();
        console.log("menu items fetched");
        res.status(200).json(data);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal server error' });
    }
})

app.get('person/:work')



app.listen(3000, () => {
    console.log("server is running on port 3000");
});





