let { MongoClient, ObjectId } = require("mongodb");
 let url = process.env.MONGO_URL;
let add = (obj,res)=>{
 
    
    let client = new MongoClient(url);

    let db =  client.db("mern");
    let collection = db.collection("events");
    collection.insertOne(obj)
    .then((result)=>(res.send(result)))
    .catch((err)=>(res.send(err)))
    .finally(()=>(client.close()));
}

let getAllBooking = (res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("mern");
    let collec = db.collection("events");
    collec.find().toArray()
    .then((result)=>(res.send(result)))
    .catch((err)=>(res.send(err)))
    .finally(()=>(client.close()));
  
}

let updateBooking = (id,data,res)=>{
      let client = new MongoClient(url);
    client.connect();
    let db = client.db("mern");
    let collec = db.collection("events");
    collec.updateOne({_id : new ObjectId(id)},{$set : data})
    .then((result)=>(res.send(result)))
    .catch((err)=>(res.send(err)))
    .finally(()=>(client.close()));


}
let deleteBooking = (id,res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("mern");
    let collec = db.collection("events");
    collec.deleteOne({_id : new ObjectId(id)})
    .then((result)=>(res.send(result)))
    .catch((err)=>(res.send(err)))
    .finally(()=>(client.close()));
}





module.exports = { add, getAllBooking ,updateBooking, deleteBooking};