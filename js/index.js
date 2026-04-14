function accessLevel() {
    let isPaid = document.getElementById("isPaid").value === "true";
    let plan = document.getElementById("isPremium-Basic").value;

     let resultado =
        !isPaid ? "Block access" :
        plan === "premium" ? "Full access" :
        "Limited access";

    document.getElementById("accessLevel").textContent = resultado;
}