/* ===================== Toggle Style-switcher ========================= */
const styleSwitcherToggle = document.querySelector(".style-switcher-toggler");

styleSwitcherToggle.addEventListener("click", () => { 
    document.querySelector(".style-switcher").classList.toggle("open"); 
});

// hide style switcher on scroll
window.addEventListener("scroll", () => { 
    if(document.querySelector(".style-switcher").classList.contains("open")) 
    {
        document.querySelector(".style-switcher").classList.remove("open");
    }
});

/* ======================== theme color ====================== */
const alternateStyles = document.querySelectorAll(".alternate-style");

function setActiveStyle(color)
{
    alternateStyles.forEach((style) => {
        if(color === style.getAttribute("title"))
        {
            style.removeAttribute("disabled");
        }
        else
        {
            style.setAttribute("disabled","true");
        }
    })
}

/* ==================theme light and dark=================== */
const daynight = document.querySelector(".day-night");
const timelineP = document.querySelector(".timeline-text");

daynight.addEventListener("click",() => {
    daynight.querySelector("i").classList.toggle("fa-sun");
    daynight.querySelector("i").classList.toggle("fa-moon");
    document.body.classList.toggle("dark");
})

window.addEventListener("load", () => {
    if(document.body.classList.contains("dark"))
    {
        daynight.querySelector("i").classList.add("fa-sun");
    }
    else
    {
        daynight.querySelector("i").classList.add("fa-moon");
        
    }
})

/* ====================typing animation================== */

/* var typed = new Typed(".typing", {
    strings: ["", "Web Designer", "web Developer", "Graphic Designer", "Youtuber"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
}); */

/* ======================== Aside ========================= */

const nav = document.querySelector(".nav"),
        navList = nav.querySelectorAll("li"),
        totalNavList = navList.length,
        allSection = document.querySelectorAll(".section"),
        totalSection = allSection.length;

        for(let i=0; i<totalNavList; i++)
        {
            const a = navList[i].querySelector("a");
            a.addEventListener("click", function()
            {
                removeBackSection();

                for(let j=0; j<totalNavList; j++)
                {
                    if(navList[j].querySelector("a").classList.contains("active"))
                    {
                        addBackSection(j);
                        // allSection[j].classList.add("back-section"); 
                    }

                    navList[j].querySelector("a").classList.remove("active");
                }
                this.classList.add("active");
                showSection(this);
                if(window.innerWidth < 1200)
                {
                    asideSectionTogglerBtn();
                }
            });
        }

        function showSection(element)
        {
            for(let i=0; i<totalSection; i++)
            {
                allSection[i].classList.remove("active");
            }
            const href = element.getAttribute("href").split("#");
            target = href[1];
            document.querySelector("#" + target).classList.add("active");
        }

        function addBackSection(num)
        {
            allSection[num].classList.add("back-section");
        }

        function removeBackSection()
        {
            for(let i=0; i<totalSection; i++)
            {
                allSection[i].classList.remove("back-section");
            }
        }
/* ============================Toggle button click======================== */

        const navToggleBtn = document.querySelector(".nav-toggle"),
            aside = document.querySelector(".aside");
            navToggleBtn.addEventListener("click", () => {
                asideSectionTogglerBtn();
            })
            function asideSectionTogglerBtn()
            {
                aside.classList.toggle("open");
                navToggleBtn.classList.toggle("open");
                for(let i=0; i<totalSection; i++)
                {
                    allSection[i].classList.toggle("open");
                }
            }

/* =========================== hire-me button================================== */
function updateNav(element)
{
    for(let i=0; i<totalNavList; i++)
    {
        navList[i].querySelector("a").classList.remove("active");
        const target = element.getAttribute("href").split("#")[1];
        if(target === navList[i].querySelector("a").getAttribute("href").split("#")[1])
        {
            navList[i].querySelector("a").classList.add("active");
        }
    }
}

document.querySelector(".hire-me").addEventListener("click", function()
{
    const sectionIndex = this.getAttribute("data-section-index");
    // console.log(sectionIndex);

    showSection(this);
    updateNav(this);

    removeBackSection();
    addBackSection(sectionIndex);
})