const fs=require("fs"),path=require("path"),bcrypt=require("bcryptjs");
const d=path.join(__dirname,"data"); if(!fs.existsSync(d))fs.mkdirSync(d,{recursive:true});
const users=[
{id:"u1",name:"Smart Ration Admin",email:"ration@gmail.com",passwordHash:bcrypt.hashSync("abishek",10),role:"SUPER_ADMIN",shopId:null},
{id:"u2",name:"Anna Nagar Seller",email:"seller@smartration.local",passwordHash:bcrypt.hashSync("Seller@12345",10),role:"SHOP_ADMIN",shopId:"s1"},
{id:"u3",name:"Demo Citizen",email:"user@smartration.local",passwordHash:bcrypt.hashSync("User@12345",10),role:"PUBLIC_USER",shopId:null}];
fs.writeFileSync(path.join(d,"users.json"),JSON.stringify(users,null,2));
console.log("Seed complete.");