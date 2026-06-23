const leaveForm = document.getElementById("leaveForm");
const leaveTableBody = document.getElementById("leaveTableBody");
const filterStatus = document.getElementById("filterStatus");
const message = document.getElementById("message");

let leaveRequests =
JSON.parse(localStorage.getItem("leaveRequests")) || [];

displayLeaves();

leaveForm.addEventListener("submit", function(e){

    e.preventDefault();

    const employeeId =
    document.getElementById("employeeId").value;

    const employeeName =
    document.getElementById("employeeName").value;

    const leaveDate =
    document.getElementById("leaveDate").value;

    const leaveReason =
    document.getElementById("leaveReason").value;

    const status =
    document.getElementById("status").value;

    leaveRequests.push({
        employeeId,
        employeeName,
        leaveDate,
        leaveReason,
        status
    });

    localStorage.setItem(
        "leaveRequests",
        JSON.stringify(leaveRequests)
    );

    message.textContent =
    "✅ Leave Request Submitted Successfully!";

    leaveForm.reset();

    displayLeaves();
});

function displayLeaves(){

    leaveTableBody.innerHTML = "";

    const filter = filterStatus.value;

    const filtered =
    leaveRequests.filter(item =>
        filter === "All" ||
        item.status === filter
    );

    filtered.forEach((item,index)=>{

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.employeeId}</td>
            <td>${item.employeeName}</td>
            <td>${item.leaveDate}</td>
            <td>${item.leaveReason}</td>
            <td class="${item.status.toLowerCase()}">
                ${item.status}
            </td>
            <td>
                <button class="delete-btn"
                onclick="deleteLeave(${index})">
                Delete
                </button>
            </td>
        `;

        leaveTableBody.appendChild(row);
    });

    updateDashboard();
}

function deleteLeave(index){

    leaveRequests.splice(index,1);

    localStorage.setItem(
        "leaveRequests",
        JSON.stringify(leaveRequests)
    );

    displayLeaves();
}

function updateDashboard(){

    document.getElementById("totalCount").textContent =
    leaveRequests.length;

    document.getElementById("approvedCount").textContent =
    leaveRequests.filter(x=>x.status==="Approved").length;

    document.getElementById("pendingCount").textContent =
    leaveRequests.filter(x=>x.status==="Pending").length;

    document.getElementById("rejectedCount").textContent =
    leaveRequests.filter(x=>x.status==="Rejected").length;
}

filterStatus.addEventListener("change", displayLeaves);