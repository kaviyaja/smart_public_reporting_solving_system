checkLogin();

async function loadDashboard() {

    const user = getCurrentUser();

    document.getElementById("welcomeUser").innerHTML =
        "Welcome, " + user.full_name;

    try {

        const response = await fetch(MY_ISSUES_API, {

            headers: getAuthHeaders()

        });

        const result = await response.json();

        if (!result.success) {

            alert(result.message);

            return;

        }

        const issues = result.data;

        let pending = 0;

        let progress = 0;

        let resolved = 0;

        document.getElementById("totalIssues").innerHTML =
            issues.length;

        issues.forEach(issue=>{

            if(issue.status==="Pending"){

                pending++;

            }

            if(issue.status==="In Progress"){

                progress++;

            }

            if(issue.status==="Resolved"){

                resolved++;

            }

        });

        document.getElementById("pendingIssues").innerHTML =
            pending;

        document.getElementById("progressIssues").innerHTML =
            progress;

        document.getElementById("resolvedIssues").innerHTML =
            resolved;

        const table =
            document.getElementById("issueTable");

        table.innerHTML="";

        issues.forEach(issue=>{

            table.innerHTML +=`

            <tr>

            <td>${issue.title}</td>

            <td>${issue.priority}</td>

            <td>${issue.status}</td>

            </tr>

            `;

        });

    }

    catch(error){

        console.log(error);

        alert("Unable to load dashboard.");

    }

}