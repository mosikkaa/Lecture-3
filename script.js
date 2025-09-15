//Movie Night Organizer

const friends = [
    {name:'Luka',age:25,info:'hasTicket'},
    {name:'Nika',age:16,info:'hasNotTicket'},
    {name:'Zuka',age:23,info:'hasNotTicket'},
    {name:'Guka',age:27,info:'hasTicket'},
    {name:'Uta',age:18,info:'hasTicket'},
    {name:'Duta',age:22,info:'hasTicket'},
    {name:'Rati',age:21,info:'hasNotTicket'},
]

const snacks1 = ['Popcorn','Chips','Kubeti','Miwistxili'];
const snacks2 = ['Kola','Fanta','Sprite'];

const filteredFriends = friends.filter(friend => friend.age>=18 && friend.info === 'hasTicket')
console.log(filteredFriends);

const newFriends = filteredFriends.map(friend => friend.name);
console.log(newFriends);

// const countFriends = filteredFriends.reduce((acc,cur) => cur=acc+1,0);
const countFriends = filteredFriends.reduce((acc) => acc+1,0);
console.log(countFriends);

const combined = snacks1.concat(snacks2);
// const combined = [...snacks1,...snacks2]
console.log(combined);


//I versia
// const factCheck = countFriends > 0 ? `We have ${countFriends} friends coming:${newFriends}
// Snacks:${combined}` : 'Movie Night is Canceled';
//console.log(factCheck);

//II versia
if(countFriends>0){
    console.log(`We have ${countFriends} friends coming:${newFriends}`);
    console.log(`Snacks:${combined}`);
}
else{
    console.log('Movie Night is Canceled');
}
