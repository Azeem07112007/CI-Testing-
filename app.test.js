const request= require("supertest");
const app=require("./app");

test("Home Page",async()=>{
    const res=await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Application is running");
})