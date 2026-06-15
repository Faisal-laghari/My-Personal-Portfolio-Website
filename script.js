const cursorGlow = document.querySelector(".cursorGlow")

document.addEventListener("mousemove", event => {

    cursorGlow.style.left = `${event.clientX}px`

    cursorGlow.style.top = `${event.clientY}px`

})

const menuBtn = document.querySelector(".menuBtn")

const navArea = document.querySelector(".navArea")

menuBtn.addEventListener("click", () => {

    navArea.classList.toggle("activeMenu")

})

const navLinks = document.querySelectorAll(".navArea a")

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navArea.classList.remove("activeMenu")

    })

})

const sections = document.querySelectorAll("section")

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("showSection")

        }

    })

},{
    threshold:0.15
})

sections.forEach(section => {

    section.classList.add("hiddenSection")

    observer.observe(section)

})

const statNumbers = document.querySelectorAll(".statCard h3")

const countAnimation = target => {

    const finalValue = parseInt(target.textContent)

    let startValue = 0

    const increment = Math.ceil(finalValue / 50)

    const counter = setInterval(() => {

        startValue += increment

        if(startValue >= finalValue){

            target.textContent = finalValue

            clearInterval(counter)

        }
        else{

            target.textContent = startValue

        }

    },30)

}

const statsObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            countAnimation(entry.target)

            statsObserver.unobserve(entry.target)

        }

    })

},{
    threshold:0.7
})

statNumbers.forEach(number => {

    statsObserver.observe(number)

})

const heroTitle = document.querySelector(".heroTitle")

const originalText = heroTitle.textContent

heroTitle.textContent = ""

let index = 0

function typingEffect(){

    if(index < originalText.length){

        heroTitle.textContent += originalText.charAt(index)

        index++

        setTimeout(typingEffect,100)

    }

}

window.addEventListener("load", typingEffect)

const navHighlightSections = document.querySelectorAll("section[id]")

window.addEventListener("scroll", () => {

    const scrollY = window.pageYOffset

    navHighlightSections.forEach(current => {

        const sectionHeight = current.offsetHeight

        const sectionTop = current.offsetTop - 200

        const sectionId = current.getAttribute("id")

        const navLink = document.querySelector(`.navArea a[href="#${sectionId}"]`)

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){

            navLink.style.color = "#6c63ff"

        }
        else{

            navLink.style.color = "#c8d0f0"

        }

    })

})

const projectCards = document.querySelectorAll(".projectCard")

projectCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px)"

    })

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)"

    })

})

const skillCards = document.querySelectorAll(".skillCard")

skillCards.forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect()

        const x = event.clientX - rect.left

        const y = event.clientY - rect.top

        card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(108,99,255,0.3), rgba(255,255,255,0.05))`

    })

    card.addEventListener("mouseleave", () => {

        card.style.background = "rgba(255,255,255,0.05)"

    })

})

const contactForm = document.querySelector(".contactForm")

contactForm.addEventListener("submit", event => {

    event.preventDefault()

    const inputs = contactForm.querySelectorAll("input, textarea")

    let isValid = true

    inputs.forEach(input => {

        if(input.value.trim() === ""){

            input.style.borderColor = "#ff4d4d"

            isValid = false

        }
        else{

            input.style.borderColor = "#6c63ff"

        }

    })

    const emailInput = contactForm.querySelector('input[type="email"]')

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if(!emailPattern.test(emailInput.value.trim())){

        emailInput.style.borderColor = "#ff4d4d"

        isValid = false

    }

    if(isValid){

        const formData = {

            name: inputs[0].value,

            email: inputs[1].value,

            subject: inputs[2].value,

            message: inputs[3].value

        }

        localStorage.setItem("portfolioContact", JSON.stringify(formData))

        alert("Message sent successfully")

        contactForm.reset()

        inputs.forEach(input => {

            input.style.borderColor = "rgba(255,255,255,0.08)"

        })

    }

})

const scrollButton = document.createElement("button")

scrollButton.innerHTML = "↑"

document.body.appendChild(scrollButton)

scrollButton.style.position = "fixed"

scrollButton.style.bottom = "30px"

scrollButton.style.right = "30px"

scrollButton.style.width = "55px"

scrollButton.style.height = "55px"

scrollButton.style.borderRadius = "50%"

scrollButton.style.background = "#6c63ff"

scrollButton.style.color = "#ffffff"

scrollButton.style.fontSize = "24px"

scrollButton.style.border = "none"

scrollButton.style.cursor = "pointer"

scrollButton.style.display = "none"

scrollButton.style.zIndex = "999"

scrollButton.style.boxShadow = "0 10px 30px rgba(108,99,255,0.4)"

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        scrollButton.style.display = "block"

    }
    else{

        scrollButton.style.display = "none"

    }

})

scrollButton.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    })

})

const mainNav = document.querySelector(".mainNav")

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        mainNav.style.position = "fixed"

        mainNav.style.top = "20px"

        mainNav.style.left = "50%"

        mainNav.style.transform = "translateX(-50%)"

        mainNav.style.width = "85%"

        mainNav.style.padding = "18px 30px"

        mainNav.style.borderRadius = "60px"

        mainNav.style.background = "rgba(13,19,40,0.85)"

        mainNav.style.backdropFilter = "blur(18px)"

        mainNav.style.border = "1px solid rgba(255,255,255,0.08)"

        mainNav.style.zIndex = "999"

    }
    else{

        mainNav.style.position = "relative"

        mainNav.style.top = "0"

        mainNav.style.left = "0"

        mainNav.style.transform = "translateX(0)"

        mainNav.style.width = "100%"

        mainNav.style.padding = "20px 0"

        mainNav.style.borderRadius = "0"

        mainNav.style.background = "transparent"

        mainNav.style.backdropFilter = "blur(0)"

        mainNav.style.border = "none"

    }

})

const currentYear = new Date().getFullYear()

const footerText = document.querySelector(".footerSection p:last-child")

footerText.innerHTML = `&copy; ${currentYear} All rights Reserved to Mr.Faisal`

window.addEventListener("load", () => {

    document.body.style.opacity = "0"

    setTimeout(() => {

        document.body.style.transition = "opacity 1s ease"

        document.body.style.opacity = "1"

    },100)

})