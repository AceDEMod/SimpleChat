export default function passCheck(myPass) {
    // check if the new password meets requirements
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>_\-\\[\]\/~`+=;']).{8,}$/;
    if (!passwordRegex.test(myPass)) {
        alert("Password must contain 8 characters, one uppercase letter and one special sign!");
        return false;
    }
    return true;
}