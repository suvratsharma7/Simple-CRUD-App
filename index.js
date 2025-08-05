import express from 'express'
import mongoose from 'mongoose'
import Product from './models/product.model.js';
import productRoute from './routes/product.route.js'

const app = express()

//Middleware:
app.use(express.json());
app.use(express.urlencoded({extended:false}));

// app.listen(3000,()=>{
//     console.log('server is running on port 3000');
// });

//routes:
app.use("/api/products", productRoute);

app.get("/",(req,res)=>{
    res.send("Hello from Node API server");
});

// app.get('/api/products',async(req,res)=>{
//     try {
//         const products= await Product.find({});
//         res.status(200).json(products);
//     } catch (error) {
//         res.status(500).json({message:error.message});
//     }
// });

// app.get('/api/products/:id', async(req,res)=>{
//     try {
//         const {id}=req.params;
//         const product=await Product.findById(id);
//         res.status(200).json(product);
//     } catch (error) {
//         res.status(500).json({message:error.message});
//     }
// });

// app.post('/api/products',(req,res)=>{
//     console.log(req.body);
//     res.send(req.body);
// });

mongoose.connect("mongodb+srv://suvratsharmame22b1214:2K22B1214102002@backenddb.tr8gaqm.mongodb.net/Node-API?retryWrites=true&w=majority")
    .then(() => {
        console.log("Connected to database!");
        app.listen(3000, () => {
            console.log("Server is running on port 3000");
        });
    })
    .catch((err) => {
        console.error("Connection failed!", err);
    });



// app.post('/api/products', async(req,res)=>{
//     try{
//         const product= await Product.create(req.body);
//         res.status(200).json(product);
//     }catch(err){
//         res.status(500).json({message:error.message});
//     }
// });

//update a product:
//  

//delete a product:
// app.delete('/api/products/:id', async(req,res)=>{
//     try{
//         const{id}=req.params;
//         const product=await Product.findByIdAndDelete(id);
//         if(!product){
//             return res.status(404).json({message:"Product not found"});
//         }
//         res.status(200).json({message:"Product deleted successfully"});
//     } catch(error){
//         res.status(500).json({message:error.message});
//     }
// });