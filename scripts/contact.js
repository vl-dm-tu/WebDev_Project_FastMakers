
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 *
 * @param {Event} event
 */
function validateContactForm(event)
{
    event.preventDefault();

    const firstName = document.getElementById("input-first-name").value;
    const lastName = document.getElementById("input-last-name").value;
    if (firstName.trim() === "" || lastName.trim() === "")
    {
        alert("Name cannot be empty!");
        return;
    }

    const message = document.getElementById("input-message").value;
    if (message.trim() === "")
    {
        alert("Message cannot be empty!");
        return;
    }

    const email = document.getElementById("input-email").value;
    if (!emailRegex.test(email))
    {
        alert("Invalid email!");
    }

}