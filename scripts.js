let prevButton = document.getElementById('prev')
let nextButton = document.getElementById('next')
let container = document.querySelector('.container')
let items = container.querySelectorAll('.list .item')
let indicator = document.querySelector('.indicators')
let dots = document.querySelectorAll('.indicators ul li')

let active = 0
let lastPosition = items.length - 1

nextButton.onclick = () => {
    items[active].classList.remove('active')
    dots[active].classList.remove('active')

    active = active + 1 > lastPosition ? 0 : active + 1

    items[active].classList.add('active')
    dots[active].classList.add('active')
    indicator.querySelector('.number').innerHTML = '0' + (active + 1)
}

prevButton.onclick = () => {
    items[active].classList.remove('active')
    dots[active].classList.remove('active')

    active = active - 1 < 0 ? lastPosition : active - 1

    items[active].classList.add('active')
    dots[active].classList.add('active')
    indicator.querySelector('.number').innerHTML = '0' + (active + 1)
}
