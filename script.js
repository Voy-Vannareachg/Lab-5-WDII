//variable
const id=document.getElementById("EnterId");
const Name=document.getElementById("EnterName");
const gender=document.getElementById("SelectGender");
const dob=document.getElementById("EnterDOB");
const role=document.getElementById("SelectRole");
const salary=document.getElementById("EnterSalary");
const phone=document.getElementById("EnterPhone");
const email=document.getElementById("EnterEmail");
const department=document.getElementById("SelectDepartment");
const username=document.getElementById("EnterUsername");
const password=document.getElementById("EnterPassword");
const address=document.getElementById("EnterAddress");
const data=[];
const employeeForm=document.getElementById("EmployeeForm");

employeeForm.addEventListener("submit", function(event) {
    event.preventDefault();
    data.push({
        id: id.value,
        name: Name.value,
        gender: gender.value,
        dob: dob.value,
        role: role.value,
        salary: salary.value,
        phone: phone.value,
        email: email.value,
        department: department.value,
        username: username.value,
        password: password.value,
        address: address.value
    });
    window.localStorage.setItem("employeeData", JSON.stringify(data));
    clearForm();
});
function clearForm() {
    id.value = "";
    Name.value = "";
    gender.value = "";
    dob.value = "";
    role.value = "";
    salary.value = "";
    phone.value = "";
    email.value = "";
    department.value = "";
    username.value = "";
    password.value = "";
    address.value = "";
}