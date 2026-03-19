const user = {
  name: "Raquel",
  age: 34,
  email: "raquel@email.com",
  activity: false,
  introduce: function(){
    console.log(`Olá, meu nome é ${this.name} e tenho ${this.age} anos.`)
  },

  setActive: function(status) {
    this.activity = status
  },

  setNewAge: function(newAge) {
   this.age = newAge
  }
}

user.setNewAge(18)
user.setActive(true)
console.log(user.activity ? "Usuário ativo" : "Usuário não está ativo.")
console.log(user.activity)
user.introduce()