import {defineSchema,defineTable} from "convex/server"
import{v} from "convex/values"
export default defineSchema({

    users: defineTable({
  email: v.string(),
  name: v.string(),
  tokenIdentifier: v.string(),//Clerk User ID for Auth
  imageUrl:v.optional(v.string()),//Profile Picture
  username:v.optional(v.string()),//Unique Username for Public
  //Activity Timetamps
   createAt:v.number(),
   lastActiveAt:v.number(),
  
})
   .index("by_token", ["tokenIdentifier"])
   .index("by_email", ["email"])//Email lookup
   .index("by_username", ["username"])// user lookup for public profiles

   .searchIndex("serach_name",{searchField:"name"})//User search
   .searchIndex("serach_email",{searchField:"email"}),

})