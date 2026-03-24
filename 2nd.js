let scope =()=> {
    if(true) {
        var a = 5      //Function scoped
        let b = 7      //Block scoped
    }
    console.log(a)     //5
    console.log(b)     //error
}

scope()