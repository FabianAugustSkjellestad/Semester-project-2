export function showAlert(message, type = "error", duration = 3000) {
    const alertBox = document.querySelector(".alert-message");
    if (alertBox) {
        alertBox.textContent = message;
        
        // Reset any previous state classes
        alertBox.classList.remove("alert-danger", "alert-success", "d-none");

        // Ensure base bootstrap alert class is present
        alertBox.classList.add("alert");

        if (type === "success") {
            alertBox.classList.add("alert-success");
        } else {
            alertBox.classList.add("alert-danger");
        }

        // Show the alert box
        alertBox.classList.remove("d-none");

        // Hide the alert box after the specified duration
        setTimeout(() => {
            alertBox.classList.add("d-none");
        }, duration);
    } else {
        alert(message); // Fallback to default alert if .alert-message is not found
    }
}