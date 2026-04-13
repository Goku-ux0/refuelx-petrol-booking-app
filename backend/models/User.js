import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  location: {
    lat: Number,
    lng: Number
  }
}, { timestamps: true })

export default mongoose.model('User', userSchema)
