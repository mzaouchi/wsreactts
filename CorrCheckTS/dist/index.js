"use strict";
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start = () => console.log("Engine started");
}
var myCar = new Car("BMW", "320", 2022);
myCar.start();
//# sourceMappingURL=index.js.map