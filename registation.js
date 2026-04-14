const form = document.querySelector("form"); // 🔥 ek hi form hona chahiye

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form); // 🔥 automatic sab data le lega

    // 🔹 File rename fix (IMPORTANT)
    const photo = document.querySelector("input[name='photo']")?.files[0];
    const aadhar = document.querySelector("input[name='aadhar']")?.files[0];
    const pan = document.querySelector("input[name='pan']")?.files[0];
    const signature = document.getElementById("signature")?.files[0];

    if (photo) formData.set("photo", photo);
    if (aadhar) formData.set("aadhar", aadhar);
    if (pan) formData.set("pan", pan);
    if (signature) formData.set("signature", signature);

    // 🔹 Validation
    if (!formData.get("name") || !formData.get("email") || !formData.get("mobile")) {
        alert("Please fill required fields!");
        return;
    }

    console.log("Sending...", Object.fromEntries(formData)); // debug

    // 🔹 Send to backend
    fetch("http://localhost:3000/register", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        alert("Form submitted successfully!");
        console.log(data);
    })
    .catch(err => {
        console.error(err);
        alert("Error submitting form");
    });
});