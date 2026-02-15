// const jsonString='{"name":"john","age":30,"city":"New York"}';
// const jsonObject=JSON.parse(jsonString);
// console.log(jsonObject.name); // Output: john

// const objectToConvert={
//     name:"john",
//     age:30,
// }
// const json=JSON.stringify(objectToConvert);
// console.log(json); // Output: {"name":"john","age":30}

/////////express/////////

const express = require('express');
const app = express();

app.get('/',function(req,res){
    res.send('Hello World!');
})

app.get('/Bhel',(req,res)=>{
    res.send('Sure Bhel is available');
})
app.get('/Idli',(req,res)=>{
    var customized_idli={
        name:'rava idli',
        size:'10cm in diameter',
        is_sambhar:true,
        is_chutney:true,
        price:50
    };
    res.send(customized_idli);
    
})

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})
