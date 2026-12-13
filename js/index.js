const skillsLink = document.querySelector("#skills-link");
const contactLink = document.querySelector("#contact-link")
const contactButton = document.querySelector("#contact-button")
const skillsDialog = document.querySelector("#skills-dialog");
const contactDialog = document.querySelector("#contact-dialog")
const closeSkills = document.querySelector("#close-skills");
const closeContact = document.querySelector("#close-contact")

skillsLink.addEventListener("click", (event) => {
    event.preventDefault();
    skillsDialog.showModal();
});

closeSkills.addEventListener("click", () => {
    skillsDialog.close();
});

skillsDialog.addEventListener("click", (event) => {
    if (event.target === skillsDialog) {
        skillsDialog.close();
    }
});

contactLink.addEventListener("click", (event) => {
    event.preventDefault();
    contactDialog.showModal();
});

if (contactButton){
    contactButton.addEventListener("click", (event) => {
        event.preventDefault();
        contactDialog.showModal();
    });
}

closeContact.addEventListener("click", () => {
    contactDialog.close();
});

contactDialog.addEventListener("click", (event) => {
    if (event.target === contactDialog) {
        contactDialog.close();
    }
});