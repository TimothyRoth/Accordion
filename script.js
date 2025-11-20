document.addEventListener("DOMContentLoaded", () => {
  initFaqClickEvent();
});

const initFaqClickEvent = () => {
  const faqHeadlines = document.querySelectorAll(".faq h3");
  const faqs = document.querySelectorAll(".faq");

  faqHeadlines.forEach((faqHeadline) => {
    faqHeadline.addEventListener("click", () => {
      faqClickEvent(faqs, faqHeadline);
    });
  });
};

const removeActiveClass = (faqs, selectedFaq) => {
      faqs.forEach((singleFaq) => {
        const singleFaqIsNotSelected = singleFaq !== selectedFaq;
        if (singleFaqIsNotSelected) {
          singleFaq.classList.remove("active");
        }
    });
}

const toggleActiveClass = selectedFaq => {
    const selectedFaqHasClassActive = selectedFaq.classList.contains("active");

      if (selectedFaqHasClassActive) {
        selectedFaq.classList.remove("active");
      } else {
        selectedFaq.classList.add("active");
      }
}

const getSelectedFaq = faqHeadline => {
      return faqHeadline.parentElement;
}

const faqClickEvent = (faqs, faqHeadline) => {
    removeActiveClass(faqs, getSelectedFaq (faqHeadline));
    toggleActiveClass(getSelectedFaq (faqHeadline));
}
