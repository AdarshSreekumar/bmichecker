

const login=()=>{
    const inputPassword=password.value
    const inputusername=username.value

    if (inputPassword && inputusername) {
        // store username to local storage
        localStorage.setItem("user",inputusername)

        // redirect to dashboard
        window.location="dashboard.html"
    }else{
        alert("Enter details")
    }
}