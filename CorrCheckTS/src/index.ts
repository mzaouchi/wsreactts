
interface Vehicle {
    make : string,
    model : string,
    year : number,
    start : ()=> void
}

class Car implements Vehicle{

    make : string
    model : string
    year: number

    constructor(make : string, model : string, year : number){
        this.make = make
        this.model = model
        this.year = year
    }

    start=()=> console.log("Engine started")
}

var myCar = new Car("BMW","320",2022)

myCar.start()