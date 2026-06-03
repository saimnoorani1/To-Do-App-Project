let addbtn = document.querySelector("#addBtn")
let input = document.querySelector("#taskInput")


function addFunction() {

    if (!input.value.trim()) {
        return alert("error", "Oops", "Please Enter The Task")
    }
    else{
         alert("success", "Task Added", "Your Task Added Successfully")
         input.value.innerHTML = ''
    }
}












function alert(icon, title, text) {
    return Swal.fire({
        icon: icon,
        title: title,
        text: text,
    });
}
