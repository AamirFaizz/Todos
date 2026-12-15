
import 'dotenv/config'
import app from './src/app.js'
import config from './src/config/config.js'
import connectDB from './src/config/db.js'

const PORT = config.PORT || 5000

try {
    await connectDB()
    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    })
} catch (error) {
    throw new Error('server is not running', error)
}