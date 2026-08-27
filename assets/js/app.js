var cl=console.log;

const studentForm = document.getElementById('studentForm')
const fname = document.getElementById('fname')
const lname = document.getElementById('lname')
const email = document.getElementById('email')
const contact = document.getElementById('contact')
const studentList = document.getElementById('studentList')
const addStdBtn = document.getElementById('addStdBtn')
const updateStdBtn =  document.getElementById('updateStdBtn')

let studentArr = [
    {
        fname: "Pratiksha",
        lname: "Kanje",
        email: "pratikshakanje@gmail.com",
        contact: "6978797779",
        id: "1",
    },
    {
        fname: "Akanksha",
        lname: "Kanje",
        email: "akankshakanje@gmail.com",
        contact: "6989797779",
        id: "2",
    }
]

//read
function createstdList(arr){
    let result = ``;

    arr.forEach((studentArr, i)=>{
        result += `<tr id=${studentArr.id}>
                                <td>${i+1}</td>
                                <td>${studentArr.fname}</td>
                                <td>${studentArr.lname}</td>
                                <td>${studentArr.email}</td>
                                <td>${studentArr.contact}</td>
                                <td class=text-center><i onClick="editStd(this)" class="fa-solid fa-pen-to-square text-primary fa-2x" role="button"></i></td>
                                <td><i onClick="deleteStd(this)" class="fa-solid fa-trash text-danger fa-2x" role="button"></i></td>
                            </tr>`
    })
    studentList.innerHTML = result
}
createstdList(studentArr)

//create
function onStdAdd(eve){
    eve.preventDefault()
    let stdObj = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        id: Date.now().toString()
    }
    studentArr.push(stdObj)
    studentForm.reset()

    createstdList(studentArr)
}

//edit
function editStd(ele){
    let EDIT_ID = ele.closest('tr').id
    let EDIT_OBJ = studentArr.find(t=>t.id === EDIT_ID)

    fname.value = EDIT_OBJ.fname,
    lname.value = EDIT_OBJ.lname,
    email.value = EDIT_OBJ.email,
    contact.value = EDIT_OBJ.contact,
    addStdBtn.classList.add("d-none")
    updateStdBtn.classList.remove("d-none")
    updateStdBtn.setAttribute("data-edit-id", EDIT_ID)
}

//update
function onStdUpdate(){
    let updateID = this.getAttribute("data-edit-id")
    this.removeAttribute('data-edit-id')

    let updateObj = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        id: updateID,
    }
    let getInd = studentArr.findIndex(s=>s.id === updateID)

    studentArr[getInd] = updateObj

    let tr = document.getElementById(updateID).children

    tr[1].innerHTML = updateObj.fname,
    tr[2].innerHTML = updateObj.lname,
    tr[3].innerHTML = updateObj.email,
    tr[4].innerHTML = updateObj.contact,
    studentForm.reset(),
    updateStdBtn.classList.add("d-none")
    addStdBtn.classList.remove("d-none")
}

//delete

function deleteStd(ele){
    let REMOVE_ID = ele.closest('tr').id

    let getConfirmation = confirm(`Are you sure, you want to remove with id ${REMOVE_ID}`)

    if(getConfirmation){
        let getIndex = studentArr.findIndex(s=>s.id === REMOVE_ID)

        studentArr.splice(getIndex,1)
        ele.closest('tr').remove()

        let tds = [...document.querySelectorAll('#studentList tr td:first-child')]

        tds.forEach((td, i)=> {
            td.innerHTML = i + 1
        })
    }
}


studentForm.addEventListener("submit", onStdAdd)
updateStdBtn.addEventListener("click", onStdUpdate)