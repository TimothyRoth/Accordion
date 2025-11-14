document.addEventListener("DOMContentLoaded", () => {
    faq();
})


const faq = () => {
    const triggers = document.querySelectorAll(".faq h3");
    const containers = document.querySelectorAll(".faq p");

    triggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const container = trigger.nextElementSibling;
            
            containers.forEach(single => {
                if(single !== container) {
                    single.classList.remove("active");
                }
            })

            if(container.classList.contains("active")) {
                container.classList.remove("active");
            } else {
                container.classList.add("active");
            }
        });
    });
};