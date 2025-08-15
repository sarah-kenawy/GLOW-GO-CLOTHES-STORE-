document.addEventListener("DOMContentLoaded", () => {
    const productButtons = document.querySelectorAll(
        ".navyshirt, .browntop, .whiteblouse, .pinkblouse, .greyshirt, .bluetop, .pinkshirt, .shirt3, .mintgreentop, .blackblouse, .yellowshirt, .shirt4, .redblouse, .orangetop, .beigeblouse, .bluetrousers, .pants, .greenskirt, .whiteskirt, .whitetrousers, .pinkpants, .denimskirt, .sweetpants , .miniskirt , .bluetrousers , .boyfriendtrousers, .pinkskirt, .blacktrousers, .wideleg, .floralskirt, .pinkshort, .reddress, .floralpinkdress, .yellowdress, .whitedress, .blackdress, .bluedress, .orangefloraldress, .pinkdress, .shortdress, .maxigreendress, .purpledress, .colorfulldress"
    );

    productButtons.forEach(button => {
        button.addEventListener("click", () => {
            let productName = button.className;

            let size = prompt(`Choose the size for product ${productName} (S/M/L/XL):`);
            if (size === null || size.trim() === "") return;

            let quantity = prompt("Enter the quantity:");
            if (quantity === null || quantity.trim() === "") return;

            let name = prompt("Enter your name:");
            if (name === null || name.trim() === "") return;

            let address = prompt("Enter your address:");
            if (address === null || address.trim() === "") return;

            let phone = prompt("Enter your phone number:");
            if (phone === null || phone.trim() === "") return;

            let email = prompt("Enter your email:");
            if (email === null || email.trim() === "") return;

            alert(`✅ Your order has been successfully placed!\n\n
Product: ${productName}
Size: ${size}
Quantity: ${quantity}
Name: ${name}
Address: ${address}
Phone: ${phone}
Email: ${email}

📦 Your order is on its way!`);
        });
    });
});
