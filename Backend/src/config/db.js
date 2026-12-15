
import mongoose from 'mongoose'
import config from '../config/config.js'

async function connectDB() {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log('Database Connected Successfully')
    } catch (error) {
        console.log('Database Connection Failed:', error.message)
    }
}

export default connectDB