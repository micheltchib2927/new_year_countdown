const wait = () => {
    return new Promise((resolve, reject) => {
        setTimeout(resolve, 1000)
    })
}

const modif = async () => {
    let months = document.getElementById("months").firstElementChild
    let days = document.getElementById("days").firstElementChild
    let hours = document.getElementById("hours").firstElementChild
    let minutes = document.getElementById("minutes").firstElementChild
    let seconds = document.getElementById("seconds").firstElementChild

    let now = Temporal.Now.plainDateTimeISO()
    let finish = new Temporal.PlainDateTime(2027, 1, 1, 0, 0)
    let distance = finish.since(now, {largestUnit: "years"})

    months.textContent = distance.months
    days.textContent = distance.days
    hours.textContent = distance.hours
    minutes.textContent = distance.minutes
    seconds.textContent = distance.seconds
    await wait()
    modif()
}

modif()

