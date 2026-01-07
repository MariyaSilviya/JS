export const variablesDemo = () => {
    console.log("Variables & Hoisting")
    console.log(a)
    var a = 10

    let b = 20
    if (b) {
        let b = 30
        console.log("Block scoped b:", b)
    }
    console.log("Global Scope b", b)
}

export const closureDemo = () => {
    console.log("Closures");

    const counter = () => {
        let count = 0
        return () => {
            count++
            console.log("Count", count)
        }
    }

    const increment = counter()
    increment()
    increment()

}

export const thisDemo = () => {
    console.log("this/call/apply")

    function greet(prefix) {
        console.log(prefix, this.name)
    }
    const user = { name: "Welcome" }
    greet.call(user, "Hello")
    greet.apply(user, ["Hi"])

    const boundGreets = greet.bind(user, "***")
    boundGreets()
    const boundGreet = greet.bind(user)

    boundGreet("Hey")

}

export const arrayDemo = () => {
    console.log("Arrays & Objects")

    const tasks = [
        { id: 1, completed: true },
        { id: 2, completed: false },
        { id: 3, completed: true },

    ]
    const completedTasks = tasks.filter(x => x.completed === true)
    console.log("Filter :", completedTasks)

    const ids = tasks.map(x => x.id)
    console.log("Map", ids)

    const completedCount = tasks.reduce((count, t) => t.completed ? count + 1 : count, 0
    )
    console.log("Reduce", completedCount)

}

export const asyncDemo = () => {
    console.log("Promises & Async/Await")

    const fakeApi = () => {
        return new Promise(resolve => {
            setTimeout(() => resolve("Data Recieved"), 1000)
        })
    }

    async function fetchData() {
        const data = await fakeApi();
        console.log(data);
    }

    fetchData()
}

export const eventLoopDemo = () => {
    console.log('Event Loop')

    console.log("Start")

    setTimeout(() => {
        console.log("Macrotask (setTimeout)");
    }, 0)

    Promise.resolve().then(() => {
        console.log("Microtask (Promise)")
    })

    console.log("End")
}