const mongoose=require('mongoose')
const connctdb=async()=>{
    try {
        const conn=await mongoose.connect(process.env.MONGO_URI)
        console.log('DB CONNECTION SUCESS',conn.connection.name)
    } catch (error) {
        console.log('Error in db connection')
    }
}

module.exports=connctdb