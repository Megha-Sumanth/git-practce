
const obj=
{
  username:"sumanth",
  age:22,
  greetingmessage: function()
  {
    console.log(`hey ${this.username}, welcome to website`)
    console.log(this)
  }
}


// obj.greetingmessage();

// obj.username="megha sumanth"
// obj.greetingmessage()


console.log(this)

