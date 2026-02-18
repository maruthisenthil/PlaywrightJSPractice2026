//object is non-primitive data type 
//reference type 

// key-value pair format 
let user ={
    name:'Senthil',
    age: 29,
    city:'Coimbatore',
    isActive: true,
    address:{
        flat: 12345,
        zip: 123456,
        lat: 10.22,
        long: 22.33
    }
}

// object in HEAP memory 
// variable in STACK memory 

console.log(user);

console.log(user.city);

console.log(user.address.flat);
console.log(user.address.lat);
console.log(user.address['zip']);
// create new value pair 
user.email="testemail@test.com"

console.log(user);
// delete a pair
delete user.age;
console.log(user);

// update the value of the pair
user.name='Maruthi'

console.log(user);