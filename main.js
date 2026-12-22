// ==========================================
// IT SUPPORT LIFE - MAIN GAME SYSTEM
// ==========================================

// PLAYER DATA
let player = JSON.parse(localStorage.getItem("itsl_player")) || {
    level: 1,
    xp: 0,
    coins: 0
};

let completedMissions = JSON.parse(
    localStorage.getItem("itsl_completed")
) || {
    internet: false,
    printer: false,
    crimping: false,
    senior: false
};

let currentMission = "";
let currentStep = 0;
let selectedAnswers = [];
let selectedTools = [];
let selectedWires = [];

const xpPerLevel = 100;

// ==========================================
// MISSION DATABASE
// ==========================================

const missions = {
    internet: {
        title: "PC NO INTERNET",
        description:
            "An employee reports that their computer cannot access the internet. The network cable is connected, but the computer still cannot browse websites. You have been assigned to investigate the problem.",
        note:
            "Don't immediately reinstall Windows. Check the physical connection and network configuration before making major changes.",
        xp: 50,
        coins: 100,
        questions: [
            {
                question:
                    "You arrive at the workstation. The LAN cable is connected, but Windows shows 'Unidentified Network'. What should you check first?",
                options: [
                    "Immediately reinstall Windows",
                    "Check the network adapter, cable connection, and IP configuration",
                    "Delete all files on the computer",
                    "Replace the monitor",
                    "Disable Windows Defender permanently"
                ],
                answer: 1,
                explanation:
                    "Start with basic network troubleshooting. Check the physical connection, adapter status, and IP configuration before attempting major changes."
            }
        ]
    },

    printer: {
        title: "PRINTER OFFLINE",
        description:
            "An employee needs to print an important document, but the office printer appears offline. Other employees may also be experiencing the same issue.",
        note:
            "Check whether the problem affects one computer or multiple computers. That helps narrow down the source of the issue.",
        xp: 40,
        coins: 80,
        questions: [
            {
                question:
                    "The printer is powered on, but the computer shows that it is offline. What is the most reasonable first step?",
                options: [
                    "Replace the printer immediately",
                    "Check the printer connection and whether it is selected as the correct printer",
                    "Format the employee's computer",
                    "Delete the Windows operating system",
                    "Change the computer's wallpaper"
                ],
                answer: 1,
                explanation:
                    "Check the connection, printer status, and selected printer before moving to more advanced troubleshooting."
            }
        ]
    },
    
        crimping: {
        title: "LAN CABLE CRIMPING",
        description:
            "Prepare an Ethernet cable and complete the crimping process.",
        note:
            "Prepare the required tools, arrange the wires using T568B, attach the RJ45 connector, and test the cable.",
        xp: 100,
        coins: 200,
        questions: []
    },

    senior: {
        title: "THE SENIOR EXAM",
        description:
            "You have been assigned a technical assessment intended for experienced IT Support personnel. Each case requires careful analysis. Some questions require exactly THREE correct answers.",
        note:
            "Read every scenario carefully. For multi-answer questions, select exactly three options. Incorrect selections will make the answer incorrect.",
        xp: 250,
        coins: 500,
        questions: [
            {
                question:
                    "A workstation cannot access the company network. After checking the physical connection, you run ipconfig and discover that the computer has received an address beginning with 169.254.x.x. Other computers in the same department are operating normally. What is the most appropriate initial diagnosis and troubleshooting approach?",
                options: [
                    "The computer has successfully received a valid address from the DHCP server.",
                    "The computer may have failed to obtain an address from DHCP, so inspect its adapter configuration and DHCP communication.",
                    "The DNS server must be completely unavailable because every 169.254 address indicates a DNS failure.",
                    "The computer should immediately be assigned a random static IP address without checking the network configuration.",
                    "The physical network adapter must be permanently damaged."
                ],
                answer: 1,
                explanation:
                    "An address in the 169.254.0.0/16 range is commonly an APIPA address. It can appear when a DHCP lease cannot be obtained. Check the adapter, VLAN, DHCP availability, and relevant connectivity."
            },

            {
                question:
                    "A new employee is connected to a switch port that should belong to VLAN 20. However, the employee cannot communicate with other devices in the intended subnet. The switch also connects to another switch through an uplink. Which THREE checks are appropriate?",
                options: [
                    "Verify that the employee's switch port is assigned to the intended access VLAN.",
                    "Verify that the uplink carries the required VLAN through its trunk configuration.",
                    "Change the employee's monitor resolution to match other workstations.",
                    "Check the IP address, subnet mask, and default gateway against the VLAN's addressing plan.",
                    "Disable every VLAN on both switches and restart the network."
                ],
                multi: true,
                answer: [0, 1, 3],
                explanation:
                    "The access port, trunk VLAN allowance, and Layer 3 addressing must be consistent. These checks help identify common VLAN connectivity problems."
            },

            {
                question:
                    "Users report that they can reach an internal server by typing its IP address, but they cannot access it using its hostname. Other network services appear to work normally. Which explanation is the most likely?",
                options: [
                    "The issue may involve DNS name resolution, such as an incorrect DNS server or missing DNS record.",
                    "The server's power supply is definitely damaged.",
                    "The keyboard driver is preventing hostname resolution.",
                    "The switch must be replaced immediately.",
                    "The computer's display adapter is malfunctioning."
                ],
                answer: 0,
                explanation:
                    "Successful access through an IP address but failure through a hostname strongly suggests a name-resolution problem. Check DNS configuration and records."
            },

            {
                question:
                    "A domain user reports that they cannot log in to a workstation. Other domain users can log in successfully from the same workstation. The issue began after an account administration change. Which THREE checks should an IT Support technician consider?",
                options: [
                    "Check whether the user account is locked, disabled, or affected by a password policy.",
                    "Check whether the monitor cable is connected correctly.",
                    "Verify that the workstation can communicate with an appropriate Domain Controller.",
                    "Check relevant time synchronization and authentication-related error messages.",
                    "Delete the user's account immediately without consulting the administrator."
                ],
                multi: true,
                answer: [0, 2, 3],
                explanation:
                    "Account status, Domain Controller connectivity, and time synchronization are relevant to domain authentication troubleshooting."
            },

            {
                question:
                    "A user can access the local network but cannot connect to a particular internal application. A connection attempt reports a timeout. What should be investigated before changing firewall rules?",
                options: [
                    "Immediately allow all inbound and outbound traffic.",
                    "Identify the application's destination address and required port, then review connectivity and firewall logs.",
                    "Disable every security feature on the workstation.",
                    "Replace the network cable without checking other evidence.",
                    "Change the user's desktop background."
                ],
                answer: 1,
                explanation:
                    "Identify the intended service and port first. Logs and connectivity tests help determine whether the problem involves routing, filtering, or the application itself."
            },

            {
                question:
                    "A company wants to improve its backup and disaster recovery process after discovering that its current backups have not been tested for several months. Which THREE actions are most appropriate?",
                options: [
                    "Schedule backups and monitor whether backup jobs complete successfully.",
                    "Keep every backup connected and writable from the same production environment at all times.",
                    "Perform periodic restore tests to verify that the backed-up data can actually be recovered.",
                    "Maintain protected offline or immutable backup copies as part of a recovery strategy.",
                    "Assume that a successful backup notification guarantees that every file can be restored."
                ],
                multi: true,
                answer: [0, 2, 3],
                explanation:
                    "A reliable backup strategy includes scheduled jobs, restore testing, and protected copies. A backup is not proven useful until recovery has been tested."
            },

            {
                question:
                    "Several employees report that their print jobs remain in the queue and never reach the network printer. The printer itself is powered on and reachable from the network. What is a reasonable next step on an affected workstation or print server?",
                options: [
                    "Replace the company's router immediately.",
                    "Inspect the print queue, Print Spooler service, and printer driver status.",
                    "Delete every user account from the domain.",
                    "Disable the network adapter permanently.",
                    "Reinstall the computer's BIOS."
                ],
                answer: 1,
                explanation:
                    "A stuck print queue, Print Spooler issue, or driver problem can prevent jobs from being processed even when the printer is reachable."
            },

            {
                question:
                    "A workstation can communicate with devices in its own subnet but cannot reach a server in another subnet. The default gateway is configured. Which troubleshooting approach is most useful?",
                options: [
                    "Inspect the routing table, verify the next-hop path, and check whether a return route exists.",
                    "Change the computer's username.",
                    "Replace the keyboard and mouse.",
                    "Disable all network routes on the router.",
                    "Assume that DNS is always the cause of inter-subnet communication failures."
                ],
                answer: 0,
                explanation:
                    "Inter-subnet communication depends on routing in both directions. Inspect the route, next hop, gateway, and return path."
            },

            {
                question:
                    "An employee reports that a business application has become unavailable during working hours. The incident affects several departments, and the service desk is receiving multiple reports. Which THREE actions should be part of an appropriate incident-management response?",
                options: [
                    "Record the impact, affected users, symptoms, and relevant evidence.",
                    "Ignore the reports until the next scheduled maintenance window.",
                    "Assess the incident's priority and escalate it according to the organization's procedure.",
                    "Provide appropriate status updates to affected users and document important actions.",
                    "Make unapproved infrastructure changes without recording them."
                ],
                multi: true,
                answer: [0, 2, 3],
                explanation:
                    "Incident management requires documenting impact, assigning appropriate priority, escalating when necessary, and communicating status."
            },

            {
                question:
                    "A workstation can successfully ping an internal server by IP address, but an application using the server's hostname cannot establish a connection. Other users are reporting similar symptoms. Which investigation is the most appropriate?",
                options: [
                    "Replace every switch in the building without gathering evidence.",
                    "Investigate DNS resolution, verify the hostname's records, and compare the configured DNS servers with the expected network settings.",
                    "Format all affected workstations immediately.",
                    "Change the server's physical location.",
                    "Disable DHCP across the company."
                ],
                answer: 1,
                explanation:
                    "When IP connectivity works but hostname-based access fails, DNS resolution should be investigated. Check records and client DNS settings."
            }
        ]
    }
};

// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

// ==========================================
// PLAYER SYSTEM
// ==========================================

function saveGame() {
    localStorage.setItem("itsl_player", JSON.stringify(player));
    localStorage.setItem("itsl_completed", JSON.stringify(completedMissions));
}

function updatePlayerUI() {
    document.getElementById("levelText").textContent =
        "LEVEL " + player.level;

    document.getElementById("coinText").textContent =
        player.coins;

    document.getElementById("xpText").textContent =
        player.xp + " / " + xpPerLevel + " XP";

    document.getElementById("xpBar").style.width =
        (player.xp / xpPerLevel * 100) + "%";

    document.getElementById("roomLevel").textContent =
        "LEVEL " + player.level + " PLAYER";
}

function addReward(xp, coins) {
    player.xp += xp;
    player.coins += coins;

    while (player.xp >= xpPerLevel) {
        player.xp -= xpPerLevel;
        player.level++;
        alert("LEVEL UP! Congratulations! You reached Level " + player.level);
    }

    saveGame();
    updatePlayerUI();
}

// ==========================================
// MISSION CARD SYSTEM
// ==========================================

function updateMissionCards() {
    const types = ["internet", "printer", "crimping", "senior"];

    types.forEach(type => {
        const status = document.getElementById(type + "Status");
        const button = document.getElementById(type + "Button");

        if (completedMissions[type]) {
            status.textContent = "COMPLETED ✓";
            status.style.color = "#43e6a0";
            button.textContent = "COMPLETED";
            button.disabled = true;
        } else {
            status.textContent = "NOT COMPLETED";
            status.style.color = "";
            button.disabled = false;
        }
    });
}

// ==========================================
// START MISSION
// ==========================================

function startMission(type) {
    if (completedMissions[type]) {
        alert("You have already completed this mission.");
        return;
    }

    currentMission = type;
    currentStep = 0;
    selectedAnswers = [];
    selectedTools = [];
    selectedWires = [];

    const mission = missions[type];

    document.getElementById("missionTitle").textContent =
        mission.title;

    document.getElementById("missionDescription").textContent =
        mission.description;

    document.getElementById("missionNote").textContent =
        mission.note;

    showPage("missionPage");

    if (type === "crimping") {
    renderCrimping();
} else if (type === "senior") {
    renderSeniorQuestion();
} else {
    renderTroubleshooting();
}
}

// ==========================================
// STANDARD QUESTION SYSTEM
// ==========================================

function renderTroubleshooting() {
    const mission = missions[currentMission];
    const question = mission.questions[currentStep];

    const area = document.getElementById("troubleshootingArea");

    area.innerHTML = `
        <div class="question-box">
            <div class="question-count">
                QUESTION ${currentStep + 1} / ${mission.questions.length}
            </div>

            <div class="question-text">${question.question}</div>

            <div class="choice-list">
                ${question.options.map((option, index) => `
                    <button class="choice-button"
                        onclick="checkTroubleshooting(${index})">
                        ${String.fromCharCode(65 + index)}. ${option}
                    </button>
                `).join("")}
            </div>

            <div id="answerFeedback"></div>
        </div>
    `;
}

function checkTroubleshooting(index) {
    const question = missions[currentMission].questions[currentStep];

    const buttons = document.querySelectorAll(".choice-button");
    buttons.forEach(button => button.disabled = true);

    const correct = index === question.answer;

    const feedback = document.getElementById("answerFeedback");

    if (correct) {
        feedback.innerHTML = `
            <div class="feedback good">
                CORRECT!<br>${question.explanation}
                <br><br>
                <button class="submit-answer" onclick="advanceAssessment()">
                    CONTINUE →
                </button>
            </div>
        `;
    } else {
        feedback.innerHTML = `
            <div class="feedback bad">
                INCORRECT.<br>
                ${question.explanation}
                <br><br>
                <button class="submit-answer" onclick="advanceAssessment()">
                    CONTINUE →
                </button>
            </div>
        `;
    }
}

// ==========================================
// SENIOR EXAM MULTI-ANSWER SYSTEM
// ==========================================

function toggleAssessmentChoice(index) {
    const question = missions.senior.questions[currentStep];

    if (selectedAnswers.includes(index)) {
        selectedAnswers = selectedAnswers.filter(item => item !== index);
    } else {
        if (selectedAnswers.length >= 3) {
            alert("You can select a maximum of THREE answers.");
            return;
        }

        selectedAnswers.push(index);
    }

    document.querySelectorAll(".choice-button").forEach((button, i) => {
        button.classList.toggle("selected", selectedAnswers.includes(i));
    });

    document.getElementById("selectionCount").textContent =
        selectedAnswers.length + " / 3 SELECTED";
}

function submitMultipleAnswer() {
    const question = missions.senior.questions[currentStep];

    if (selectedAnswers.length !== 3) {
        alert("Please select exactly THREE answers.");
        return;
    }

    const correct =
        selectedAnswers.length === question.answer.length &&
        question.answer.every(answer => selectedAnswers.includes(answer));

    document.querySelectorAll(".choice-button").forEach(button => {
        button.disabled = true;
    });

    document.getElementById("submitMulti").disabled = true;

    const feedback = document.getElementById("answerFeedback");

    feedback.innerHTML = `
        <div class="feedback ${correct ? "good" : "bad"}">
            ${correct ? "CORRECT!" : "INCORRECT."}<br>
            ${question.explanation}
            <br><br>
            <button class="submit-answer" onclick="advanceAssessment()">
                CONTINUE →
            </button>
        </div>
    `;
}

function renderSeniorQuestion() {
    const question = missions.senior.questions[currentStep];

    const area = document.getElementById("troubleshootingArea");

    selectedAnswers = [];

    area.innerHTML = `
        <div class="question-box">
            <div class="question-count">
                SENIOR EXAM — QUESTION ${currentStep + 1} / 10
            </div>

            <div class="progress-track">
                <div class="progress-fill"
                    style="width:${((currentStep + 1) / 10) * 100}%">
                </div>
            </div>

            <div class="question-text">${question.question}</div>

            ${question.multi ? `
                <p style="color:#00e5ff;margin-bottom:12px;">
                    SELECT EXACTLY THREE ANSWERS
                </p>
            ` : ""}

            <div class="choice-list">
                ${question.options.map((option, index) => `
                    <button class="choice-button"
                        onclick="${question.multi
                            ? `toggleAssessmentChoice(${index})`
                            : `checkTroubleshooting(${index})`}">
                        ${String.fromCharCode(65 + index)}. ${option}
                    </button>
                `).join("")}
            </div>

            ${question.multi ? `
                <div id="selectionCount" style="margin-top:14px;color:#00e5ff;">
                    0 / 3 SELECTED
                </div>

                <button class="submit-answer"
                    id="submitMulti"
                    onclick="submitMultipleAnswer()">
                    SUBMIT ANSWER
                </button>
            ` : ""}

            <div id="answerFeedback"></div>
        </div>
    `;
}

function advanceAssessment() {
    currentStep++;

    const questions = missions[currentMission].questions;

    if (currentStep >= questions.length) {
        finishMission();
        return;
    }

    if (currentMission === "senior") {
        renderSeniorQuestion();
    } else {
        renderTroubleshooting();
    }
}

// ==========================================
// CRIMPING SIMULATION
// ==========================================

const requiredTools = [
    "Crimping Tool",
    "RJ45 Connector",
    "UTP Cable",
    "LAN Tester",
    "Cable Stripper"
];

const allTools = [
    "Crimping Tool",
    "RJ45 Connector",
    "UTP Cable",
    "LAN Tester",
    "Cable Stripper",
    "HDMI Cable",
    "USB Cable",
    "Computer Mouse",
    "Keyboard",
    "Screwdriver"
];

const t568bOrder = [
    "White/Orange",
    "Orange",
    "White/Green",
    "Blue",
    "White/Blue",
    "Green",
    "White/Brown",
    "Brown"
];

function renderCrimping() {
    const area = document.getElementById("troubleshootingArea");

    if (currentStep === 0) {
        area.innerHTML = `
            <div class="question-box">
                <div class="question-count">STEP 1 / 4 — TOOL PREPARATION</div>
                <div class="question-text">
                    Select the FIVE tools and materials needed to prepare and test a LAN cable.
                </div>

                <div class="tool-grid">
                    ${allTools.map(tool => `
                        <button class="tool-button"
                            onclick="selectTool('${tool}')">
                            ${tool}
                        </button>
                    `).join("")}
                </div>

                <p id="toolCount" style="margin-top:15px;color:#00e5ff;">
                    0 / 5 TOOLS SELECTED
                </p>

                <button class="submit-answer" onclick="checkTools()">
                    CONFIRM TOOLS
                </button>

                <div id="toolFeedback"></div>
            </div>
        `;
    }

    if (currentStep === 1) {
        selectedWires = [];

        area.innerHTML = `
            <div class="question-box">
                <div class="question-count">STEP 2 / 4 — WIRE ARRANGEMENT</div>
                <div class="question-text">
                    Arrange the eight cable wires in the correct T568B order.
                    Select the colors one by one.
                </div>

                <div class="wire-order" id="wireOrder">
                    Your selected order will appear here.
                </div>

                <div class="wire-grid">
                    ${[
                        "White/Orange", "Orange",
                        "White/Green", "Blue",
                        "White/Blue", "Green",
                        "White/Brown", "Brown"
                    ].map(wire => `
                        <button class="wire-button"
                            onclick="selectWire('${wire}')">
                            ${wire}
                        </button>
                    `).join("")}
                </div>

                <button class="submit-answer" onclick="checkWires()">
                    CONFIRM WIRE ORDER
                </button>

                <div id="wireFeedback"></div>
            </div>
        `;
    }

    if (currentStep === 2) {
        area.innerHTML = `
            <div class="question-box">
                <div class="question-count">STEP 3 / 4 — CRIMPING PROCESS</div>
                <div class="question-text">
                    The wires have been arranged. The cable is ready for the
                    connector installation and crimping stage.
                </div>

                <div class="wire-order">
                    ${t568bOrder.join(" | ")}
                </div>

                <p style="color:#bdcadd;line-height:1.6;">
                    In a real task, ensure the wires are fully inserted into
                    the connector and that the cable jacket is properly
                    positioned before crimping.
                </p>

                <button class="submit-answer" onclick="performCrimping()">
                    START CRIMPING
                </button>

                <div id="crimpFeedback"></div>
            </div>
        `;
    }

    if (currentStep === 3) {
        area.innerHTML = `
            <div class="question-box">
                <div class="question-count">STEP 4 / 4 — LAN TESTER</div>
                <div class="question-text">
                    The cable has been crimped. Complete the visual LAN tester
                    simulation to finish the mission.
                </div>

                <div id="testerDisplay" class="wire-order">
                    LAN TESTER: READY<br>
                    STATUS: WAITING FOR TEST
                </div>

                <button class="submit-answer" onclick="runLanTester()">
                    RUN CABLE TEST
                </button>

                <div id="testerFeedback"></div>
            </div>
        `;
    }
}

function selectTool(tool) {
    if (selectedTools.includes(tool)) {
        selectedTools = selectedTools.filter(item => item !== tool);
    } else {
        if (selectedTools.length >= 5) {
            alert("Select only five tools.");
            return;
        }
        selectedTools.push(tool);
    }

    document.querySelectorAll(".tool-button").forEach(button => {
        button.classList.toggle(
            "selected",
            selectedTools.includes(button.textContent.trim())
        );
    });

    document.getElementById("toolCount").textContent =
        selectedTools.length + " / 5 TOOLS SELECTED";
}

function checkTools() {
    const correct =
        requiredTools.every(tool => selectedTools.includes(tool)) &&
        selectedTools.length === 5;

    if (!correct) {
        document.getElementById("toolFeedback").innerHTML = `
            <div class="feedback bad">
                Some tools are incorrect or missing. Review your selection.
            </div>
        `;
        return;
    }

    document.getElementById("toolFeedback").innerHTML = `
        <div class="feedback good">
            All required tools selected!
            <br><br>
            <button class="submit-answer" onclick="nextCrimpStep()">
                CONTINUE →
            </button>
        </div>
    `;
}

function selectWire(wire) {
    if (selectedWires.includes(wire)) {
        return;
    }

    if (selectedWires.length >= 8) {
        return;
    }

    selectedWires.push(wire);

    document.getElementById("wireOrder").textContent =
        selectedWires.map((item, index) =>
            (index + 1) + ". " + item
        ).join(" | ");
}

function checkWires() {
    const correct = t568bOrder.every(
        (wire, index) => selectedWires[index] === wire
    ) && selectedWires.length === 8;

    if (!correct) {
        document.getElementById("wireFeedback").innerHTML = `
            <div class="feedback bad">
                The wire order is not correct. Try arranging the colors again.
                <br><br>
                <button class="submit-answer" onclick="resetWires()">
                    RESET ORDER
                </button>
            </div>
        `;
        return;
    }

    document.getElementById("wireFeedback").innerHTML = `
        <div class="feedback good">
            T568B wire order is correct!
            <br><br>
            <button class="submit-answer" onclick="nextCrimpStep()">
                CONTINUE →
            </button>
        </div>
    `;
}

function resetWires() {
    selectedWires = [];
    renderCrimping();
}

function nextCrimpStep() {
    currentStep++;
    renderCrimping();
}

function performCrimping() {
    const feedback = document.getElementById("crimpFeedback");

    feedback.innerHTML = `
        <div class="feedback good">
            CONNECTOR INSTALLED<br>
            CRIMPING PROCESS COMPLETE
            <br><br>
            <button class="submit-answer" onclick="nextCrimpStep()">
                CONTINUE TO TESTER →
            </button>
        </div>
    `;
}

function runLanTester() {
    const display = document.getElementById("testerDisplay");
    const feedback = document.getElementById("testerFeedback");

    display.innerHTML = `
        LAN TESTER: TEST COMPLETE<br><br>
        1 — 2 — 3 — 4 — 5 — 6 — 7 — 8<br>
        STATUS: SIMULATED PASS
    `;

    feedback.innerHTML = `
        <div class="feedback good">
            Simulation completed successfully!
            <br>
            Note: This is a visual game simulation, not a real cable test.
            <br><br>
            <button class="submit-answer" onclick="finishMission()">
                COMPLETE MISSION
            </button>
        </div>
    `;
}

// ==========================================
// MISSION COMPLETION
// ==========================================

function finishMission() {
    const mission = missions[currentMission];

    if (completedMissions[currentMission]) {
        return;
    }

    completedMissions[currentMission] = true;

    addReward(mission.xp, mission.coins);

    updateMissionCards();

    document.getElementById("troubleshootingArea").innerHTML = `
        <div class="result-panel">
            <h2>MISSION COMPLETED!</h2>
            <p>
                Congratulations! You have successfully completed
                <strong>${mission.title}</strong>.
            </p>
            <p>
                REWARDS<br>
                +${mission.xp} XP<br>
                +${mission.coins} COINS
            </p>
            <button class="submit-answer"
                onclick="showPage('missionsPage')">
                BACK TO MISSION CENTER
            </button>
        </div>
    `;

    saveGame();
}

// ==========================================
// INITIALIZE GAME
// ==========================================

updatePlayerUI();
updateMissionCards();
saveGame();
