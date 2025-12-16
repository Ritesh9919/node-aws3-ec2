import express from 'express'
import {connectDB} from './db.js'
import {User} from './user.model.js'

const PORT = process.env.PORT || 8000

const app = express()
app.use(express.json())

// database
connectDB()

app.get('/', (req, res)=> {
    res.send("Hello World")
})


app.get('/users', async(req, res)=> {
    try {
        const users = await User.find()
        return res.status(200).json({success:true, users})
    } catch (error) {
        console.error(error)
    }
    
})


app.post('/users', async(req, res)=> {
    try {
        const {name, email} = req.body
        await User.create({name, email})
        return res.status(201).json({success:true, message:"User added successfully"})
    } catch (error) {
        console.error(error)
    }
})


    app.listen(PORT, ()=> {
        console.log(`Server is running on port:${PORT}`)
    })

    