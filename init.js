const mongoose = require("mongoose");
const Chat =require("./models/chats.js")


main()
.then(() => {
    console.log("connection Sucessful");
}).catch((err) => console.log(err))

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/Whatsapp')
}


let allchats = [
    {
        from: "neha",
        to: "priya",
        message: "send me your exam sheet",
        created_at: new Date()
    },
    {
        from: "rahul",
        to: "amit",
        message: "bhai notes bhej de",
        created_at: new Date()
    },
    {
        from: "priya",
        to: "neha",
        message: "kal college kab aa rahi ho?",
        created_at: new Date()
    },
    {
        from: "ankit",
        to: "riya",
       message: "assignment complete hua kya?",
        created_at: new Date()
    },
    {
        from: "rohan",
        to: "nikhil",
        message: "aaj match dekhne chalte?",
        created_at: new Date()
    },
    {
        from: "sneha",
        to: "meera",
        message: "class test ka syllabus kya hai?",
        created_at: new Date()
    },
    {
        from: "arjun",
        to: "komal",
        message: "library ja rahe ho kya?",
        created_at: new Date()
    },
    {
        from: "tanya",
        to: "simran",
        message: "presentation slides bhej do",
        created_at: new Date()
    },
    {
        from: "deepak",
        to: "varun",
        message: "kal ki class cancel hai kya?",
        created_at: new Date()
    },
    {
        from: "mayank",
        to: "ayush",
        message: "lab ka timing confirm karo",
        created_at: new Date()
    }
];

Chat.insertMany(allchats);

