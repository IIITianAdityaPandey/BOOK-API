import express from "express"
import books from "./MOCK_DATA.json" with {type:"json"}
import fs from "fs"

const app=express();
const PORT=8000;

app.use(express.urlencoded({extended:false}))

app.get("/",(req,res)=>{
    res.send("WELCOME TO BOOK STORE")
})

app.get("/books",(req,res)=>{
    const html=`<ul>
    ${books.map(book=>`<li>${book.book_name}</li>`).join("")}
    </ul>`
    res.send(html)
})

app.get("/book/:id",(req,res)=>{
    const id=req.params.id
    const html=`<ul>
    ${books.map(bk=>{
        if(bk.id==id){
            return `<li>${bk.book_name}</li>`;
        }
    }).join("")}
    </ul>`
    res.send(html)
})

//REST API

app.route("/api/books")
.get((req,res)=>{
    res.send(books)
})
.post((req,res)=>{
    const body=req.body;
    books.push({id:books.length+1,...body})
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(books),(err,data)=>{})
})

app.route("/api/book/:id")
.get((req,res)=>{
    const id=req.params.id
    const bk=books.filter(bks=>bks.id==id)
    res.send(bk)
})
.patch((req,res)=>{
    const body=req.body
    const id=req.params.id
    const bks=books.filter(bk=>bk.id!=body.id);
    bks.push(body)
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(bks),(err,data)=>{})
})
.delete((req,res)=>{
    const body=req.body
    const id=req.params.id
    const bks=books.filter(bk=>bk.id!=body.id);
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(bks),(err,data)=>{})
})

app.listen(PORT,console.log(`Server is listerning on the PORT ${PORT}`))