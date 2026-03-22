document.getElementById("submitBtn").addEventListener("click", () => {
    
    const text = document.getElementById("rumourText").value;

    if(text === ""){
        alert("Please enter a rumour");
        return;
    }

    fetch("http://localhost:3000/add-rumour", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            text: text
        })
    })
    .then(res => res.text())
    .then(data => {
        alert("Rumour submitted successfully!");
        document.getElementById("rumourText").value = "";
    })
    .catch(err => {
        console.error(err);
        alert("Error submitting rumour");
    });

});