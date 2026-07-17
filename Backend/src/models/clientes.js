import {Schema, model} from "mongoose"

const customerSchema =  new Schema({
    name:{type:String},
    lastname:{type:String},
    email:{type:String},
    password:{type:String},
    isVerified:{type:Boolean},
    loginAttempts:{type:Number},
    timeOut:{type:Date}
},{
    timestamps:true,
    strict:false
})
export default("customer", customerSchema)