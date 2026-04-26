const express=require('express');
const session=require('express-session');
const path=require('path');

const app=express();


app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

app.use(express.urlencoded({extended:true}));

app.use(session({
    secret:'Sana123',
    resave:false,
    saveuninitialized:false
}));


app.use((req,res,next)=>{
    res.set('cache-control','no-store');
    next();
});

const USERNAME="Sana";
const PASSWORD="1234";

app.get('/',(req,res)=>{
    if(req.session.user){
        return res.redirect('/home');
    }
    res.render('login',{error:null});
});


app.post('/login',(req,res)=>{
    const {username,password}=req.body;
    if(username===USERNAME&&password===PASSWORD){

        req.session.user=username;
        res.redirect('/home');
    }else{
        res.render('login',{error:"Invalid username or password"});
    }
});


app.get('/home',(req,res)=>{
    console.log(req.session?.user)
    if(!req.session.user){
        return res.redirect('/');
    }
    res.render('home',{user:req.session.user});

});


app.get('/logout',(req,res)=>{
    req.session.destroy(()=>{
        res.redirect('/');
    });
});

app.listen(5000,()=>{
    console.log("server running on http://localhost:5000");
    
});


