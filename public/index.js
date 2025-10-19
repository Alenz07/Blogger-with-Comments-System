console.log("yes its working")
window.onload = function(){
    receiving()
}

 async function sending(event){
    console.log("sending function is called")
    event.preventDefault()
    
   const obj = {
title: document.getElementById("Title").value,
author: document.getElementById("Author").value,
content: document.getElementById("Content").value

    }
    await axios.post("http://localhost:2000/post", obj)
    console.log("yes info sent")
    receiving()
  
  
}
let article = document.createElement("article")
article.id = "article"  


const receiving = async() => {
    try {
        const response = await axios.get("http://localhost:2000/post")
        console.log("receiving is called")
        const data = response.data
        console.log(data)

        article.innerHTML = data.map(item => `
            <h2>${item.title}</h2>
            <p class="author">Author: ${item.author}</p>
            <p>${item.content}</p>
               ${item.comments.map(c =>`<label id="author">${c.name}</label><br><li>${c.comment}</li>`)}
            <form onsubmit = "sendComment(event, ${item.id})" >
            <input type="text" placeholder="Add Name" name="name" id ="name"><br>
            <textarea placeholder="Your comment" name="comment" id="comment"></textarea>
            <button type="submit">Add</button>
            </form>
        `).join("")
      
      
        
        document.body.appendChild(article) 
    } catch (error) {
        console.log(error)
    }
}
sendComment = async(event,id)=>{
    event.preventDefault()
    console.log("send comment is called")
const obj = {
    name: event.target.querySelector("input[id='name']").value,
    comment: event.target.querySelector("textarea[id='comment']").value,
    blogId: id
}
console.log(obj)
try {
    await axios.post("http://localhost:2000/comment",obj)
    console.log("yes comment is sent")
    receiving()
} catch (error) {
    console.log(error)
}
}
