const stages = {
        raw: {
          title: "Zone 1 · Raw Material Warehouse",
          subtitle: "Materials registered in the warehouse",
          count:
            '<i class="fa-solid fa-boxes-stacked" aria-hidden="true"></i> 4 materials',
          body: '<div class="demo-note"><i class="fa-solid fa-flask"></i> Materials registered in the raw-material warehouse</div><div class="section-row"><span class="section-label">Raw materials</span><span class="section-meta">4 items</span></div><div class="material-list"><div class="material-row"><div><div class="material-label">Material</div><div class="material-name">Wheat flour</div></div><div><div class="material-label">Available</div><div class="material-value">1,250 kg</div></div><div><div class="material-label">QR / ID</div><div class="material-value">MAT-0001</div></div><div><div class="material-label">Status</div><span class="stock-status"><i class="fa-solid fa-circle"></i> Available</span></div></div><div class="material-row"><div><div class="material-label">Material</div><div class="material-name">Sugar</div></div><div><div class="material-label">Available</div><div class="material-value">640 kg</div></div><div><div class="material-label">QR / ID</div><div class="material-value">MAT-0002</div></div><div><div class="material-label">Status</div><span class="stock-status"><i class="fa-solid fa-circle"></i> Available</span></div></div><div class="material-row"><div><div class="material-label">Material</div><div class="material-name">Cocoa powder</div></div><div><div class="material-label">Available</div><div class="material-value">180 kg</div></div><div><div class="material-label">QR / ID</div><div class="material-value">MAT-0003</div></div><div><div class="material-label">Status</div><span class="stock-status"><i class="fa-solid fa-circle"></i> Available</span></div></div><div class="material-row"><div><div class="material-label">Material</div><div class="material-name">Milk powder</div></div><div><div class="material-label">Available</div><div class="material-value">95 kg</div></div><div><div class="material-label">QR / ID</div><div class="material-value">MAT-0004</div></div><div><div class="material-label">Status</div><span class="stock-status"><i class="fa-solid fa-circle"></i> Available</span></div></div></div>',
        },
        dispensing: {
          title: "Zone 2 · Material Weighing & QR",
          subtitle:
            "Material QR scans and scale weights captured during mobile preparation, then linked to a batch and mixer when the new QR is scanned.",
          count:
            '<i class="fa-solid fa-barcode" aria-hidden="true"></i> 4 weigh events',
          body: '<div class="zone-stats" style="margin-top:10px"><div class="metric-card blue"><div class="metric-label">Weigh records</div><div class="metric-value">4</div></div><div class="metric-card amber"><div class="metric-label">Ready to load</div><div class="metric-value">1</div></div><div class="metric-card green"><div class="metric-label">Added to batches</div><div class="metric-value">3</div></div><div class="metric-card"><div class="metric-label">Latest scale reading</div><div class="metric-value" style="font-size:14px">14:21</div></div></div><div class="section-row"><span class="section-label">How a weighed pack reaches a batch</span><span class="section-meta">The second QR scan records the batch and mixer</span></div><div class="scan-flow-strip"><div class="scan-flow-step"><b>01</b><div><strong>Scan material QR</strong><small>Identify the raw material sack.</small></div></div><div class="scan-flow-step"><b>02</b><div><strong>Capture weight · create new QR</strong><small>The weighed pack keeps its own QR and weight record.</small></div></div><div class="scan-flow-step"><b>03</b><div><strong>Scan weighed-pack QR at mixer</strong><small>Register it to the selected Job Order, batch and machine.</small></div></div></div>',
        },
        production: {
          title: "Zone 3 · Production Rooms",
          subtitle:
            "Three production rooms, including a Mix3 machine in Room 3. Mixer motor and discharge-gate signals are shown.",
          count:
            '<i class="fa-solid fa-gears" aria-hidden="true"></i> 3 rooms · 5 machines',
          body: '<div class="demo-note"><i class="fa-solid fa-flask"></i> Motor and discharge-gate states associated with production batches</div><div class="zone-stats" style="margin-top:10px"><div class="metric-card blue"><div class="metric-label">Production rooms</div><div class="metric-value">3</div></div><div class="metric-card green"><div class="metric-label">Mixers</div><div class="metric-value">2</div></div><div class="metric-card"><div class="metric-label">Filling machines</div><div class="metric-value">2</div></div><div class="metric-card"><div class="metric-label">Mix3</div><div class="metric-value" style="font-size:12px">1 machine</div></div></div><div class="section-row"><span class="section-label">Room equipment</span><span class="section-meta">Mixer, filling and casing equipment</span></div><div class="room-grid room-grid-three"><section class="room-card"><div class="room-head"><div class="room-title">Room 1</div><span class="room-equipment-count">2 machines</span></div><div class="machine-grid"><article class="machine-card"><div class="machine-card-top"><div><div class="machine-id">R1_Mix1</div><div class="machine-name">Mixer 1</div><div class="machine-kind">Mixer</div></div><span class="machine-status"><i class="fa-solid fa-circle" style="color:#15996b"></i> Running</span></div><div class="signal-grid"><div class="signal-box"><div class="signal-label">Mixer motor</div><div class="signal-value">Running</div></div><div class="signal-box"><div class="signal-label">Discharge gate</div><div class="signal-value">Closed</div></div></div><div class="iot-note"><i class="fa-solid fa-tower-broadcast"></i> Latest equipment signal</div></article><article class="machine-card"><div class="machine-card-top"><div><div class="machine-id">R1_Fill1</div><div class="machine-name">Filling Machine 1</div><div class="machine-kind">Packing</div></div><span class="machine-status"><i class="fa-solid fa-circle"></i> No live data</span></div><div class="empty-copy" style="margin-top:14px">Filling-machine signals are not available in this preview.</div></article></div></section><section class="room-card"><div class="room-head"><div class="room-title">Room 2</div><span class="room-equipment-count">2 machines</span></div><div class="machine-grid"><article class="machine-card"><div class="machine-card-top"><div><div class="machine-id">R2_Mix1</div><div class="machine-name">Mixer 2</div><div class="machine-kind">Mixer</div></div><span class="machine-status"><i class="fa-solid fa-circle"></i> Stopped</span></div><div class="signal-grid"><div class="signal-box"><div class="signal-label">Mixer motor</div><div class="signal-value">Stopped</div></div><div class="signal-box"><div class="signal-label">Discharge gate</div><div class="signal-value">Open</div></div></div><div class="iot-note"><i class="fa-solid fa-tower-broadcast"></i> Latest machine signal</div></article><article class="machine-card"><div class="machine-card-top"><div><div class="machine-id">R2_Fill1</div><div class="machine-name">Filling Machine 2</div><div class="machine-kind">Packing</div></div><span class="machine-status"><i class="fa-solid fa-circle"></i> No live data</span></div><div class="empty-copy" style="margin-top:14px">Filling-machine signals are not available in this preview.</div></article></div></section><section class="room-card"><div class="room-head"><div class="room-title">Room 3</div><span class="room-equipment-count">1 machine</span></div><div class="machine-grid"><article class="machine-card"><div class="machine-card-top"><div><div class="machine-id">R3_Mixer</div><div class="machine-name">Mix3</div><div class="machine-kind">Mix3</div></div><span class="machine-status" style="background:#fff6e9;color:#8a5a00;border-color:#f1d38d"><i class="fa-solid fa-broom" style="color:#c28a17"></i> Cleaning</span></div><div class="signal-grid"><div class="signal-box" style="background:#fff6e9;border-color:#f1d38d"><div class="signal-label">Current activity</div><div class="signal-value" style="color:#8a5a00">Cleaning</div></div></div></article></div></section></div>',
        },
        finished: {
          title: "Zone 4 · Packing & Bagging",
          subtitle:
            "Powder is discharged from the mixer for filling into sacks. Sack counts and sack QR tracking are outside this preview.",
          count:
            '<i class="fa-solid fa-arrow-down-wide-short" aria-hidden="true"></i> 3 recent IoT events',
          body: '<div class="demo-note"><i class="fa-solid fa-flask"></i> Latest mixer and discharge-gate events</div><div class="zone-stats" style="margin-top:10px"><div class="metric-card green"><div class="metric-label">Mixers reporting</div><div class="metric-value">2</div></div><div class="metric-card blue"><div class="metric-label">Motor signal</div><div class="metric-value" style="font-size:14px">Running</div></div><div class="metric-card amber"><div class="metric-label">Discharge gate</div><div class="metric-value" style="font-size:14px">Open</div></div><div class="metric-card"><div class="metric-label">Latest event</div><div class="metric-value" style="font-size:14px">14:25:00</div></div></div>',
        },
      };
      const addedMaterialRows = [];
      const usedMaterialIds = ["MAT-0001", "MAT-0002", "MAT-0003", "MAT-0004"];
      const tabs = [...document.querySelectorAll(".stage-button")];
      const panel = document.getElementById("stagePanel");
      function selectStage(key, focusTab = false) {
        const stage = stages[key];
        if (!stage) return;
        tabs.forEach((tab) => {
          const selected = tab.dataset.stage === key;
          tab.setAttribute("aria-selected", String(selected));
          tab.tabIndex = selected ? 0 : -1;
          if (selected && focusTab) tab.focus();
        });
        panel.dataset.stage = key;
        panel.setAttribute("aria-labelledby", "tab-" + key);
        document.getElementById("zoneIndex").textContent = {
          raw: "01",
          dispensing: "02",
          production: "03",
          finished: "04",
        }[key];
        document.getElementById("zoneTitle").textContent = stage.title;
        document.getElementById("zoneSubtitle").textContent = stage.subtitle;
        document.getElementById("zoneCount").innerHTML = stage.count;
        const content = document.getElementById("zoneContent");
        content.innerHTML = stage.body;
        if (key === "raw")
          addedMaterialRows.forEach((row) =>
            content
              .querySelector(".material-list")
              ?.insertAdjacentHTML("beforeend", row),
          );
        document.getElementById("addMaterialButton").hidden = key !== "raw";
        content.classList.remove("zone-content");
        requestAnimationFrame(() => content.classList.add("zone-content"));
      }
      tabs.forEach((tab, index) => {
        tab.tabIndex = index === 0 ? 0 : -1;
        tab.addEventListener("click", () => selectStage(tab.dataset.stage));
        tab.addEventListener("keydown", (event) => {
          if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key))
            return;
          event.preventDefault();
          const next =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? tabs.length - 1
                : (index +
                    (event.key === "ArrowRight" ? 1 : -1) +
                    tabs.length) %
                  tabs.length;
          selectStage(tabs[next].dataset.stage, true);
        });
      });
      selectStage("raw");
      const toast = document.getElementById("toast");
      let toastTimer;
      function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
      }
      const materialModal = document.getElementById("materialModal");
      const materialForm = document.getElementById("materialForm");
      const addMaterialButton = document.getElementById("addMaterialButton");
      function closeMaterialDialog() {
        materialModal.hidden = true;
      }
      addMaterialButton.addEventListener("click", () => {
        if (panel.dataset.stage !== "raw") return;
        materialModal.hidden = false;
        document.getElementById("materialName").focus();
      });
      document
        .getElementById("closeMaterialModal")
        .addEventListener("click", closeMaterialDialog);
      document
        .getElementById("cancelMaterial")
        .addEventListener("click", closeMaterialDialog);
      materialModal.addEventListener("click", (event) => {
        if (event.target === materialModal) closeMaterialDialog();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !materialModal.hidden)
          closeMaterialDialog();
      });
      function escapeHtml(value) {
        return String(value).replace(
          /[&<>"']/g,
          (char) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[char],
        );
      }
      materialForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (panel.dataset.stage !== "raw") return;
        const name = document.getElementById("materialName").value.trim();
        const qr = document
          .getElementById("materialQr")
          .value.trim()
          .toUpperCase();
        const stock = Number(
          document.getElementById("materialStock").value || 0,
        );
        const unit = document.getElementById("materialUnit").value;
        if (usedMaterialIds.includes(qr)) {
          showToast("This QR / Material ID is already in use.");
          document.getElementById("materialQr").focus();
          return;
        }
        const row =
          '<div class="material-row"><div><div class="material-label">Material</div><div class="material-name">' +
          escapeHtml(name) +
          '</div></div><div><div class="material-label">Available</div><div class="material-value">' +
          stock.toLocaleString("en-US", { maximumFractionDigits: 2 }) +
          " " +
          escapeHtml(unit) +
          '</div></div><div><div class="material-label">QR / ID</div><div class="material-value">' +
          escapeHtml(qr) +
          '</div></div><div><div class="material-label">Status</div><span class="stock-status"><i class="fa-solid fa-circle"></i> Available</span></div></div>';
        usedMaterialIds.push(qr);
        addedMaterialRows.push(row);
        const count = usedMaterialIds.length;
        stages.raw.count =
          '<i class="fa-solid fa-boxes-stacked" aria-hidden="true"></i> ' +
          count +
          " materials";
        stages.raw.body = stages.raw.body.replace(
          /<span class="section-meta">\d+ items<\/span>/,
          '<span class="section-meta">' + count + " items</span>",
        );
        selectStage("raw");
        materialForm.reset();
        document.getElementById("materialStock").value = "0";
        closeMaterialDialog();
        showToast("Material added to the Zone 1 preview.");
      });
      document.querySelectorAll(".nav-link").forEach((link) =>
        link.addEventListener("click", (event) => {
          event.preventDefault();
          document
            .querySelectorAll(".nav-link")
            .forEach((item) => item.classList.remove("active"));
          link.classList.add("active");
          if (link.dataset.nav !== "MIFAD Expert")
            showToast(link.dataset.nav + " is outside this screen preview.");
        }),
      );
      document
        .getElementById("lineFilter")
        .addEventListener("change", (event) =>
          showToast("Filter set to " + event.target.value + "."),
        );
      const dropdownButtons = [
        ["aiButton", "aiDropdown"],
        ["notificationButton", "notificationDropdown"],
      ];
      dropdownButtons.forEach(([buttonId, dropdownId]) => {
        const button = document.getElementById(buttonId),
          dropdown = document.getElementById(dropdownId);
        button.addEventListener("click", (event) => {
          event.stopPropagation();
          document.querySelectorAll(".dropdown").forEach((other) => {
            if (other !== dropdown) other.classList.remove("open");
          });
          dropdown.classList.toggle("open");
        });
      });
      document
        .getElementById("userButton")
        .addEventListener("click", () =>
          showToast("Signed in as System Administrator."),
        );
      document
        .querySelector(".account-logout")
        .addEventListener("click", () =>
          showToast("Sign out is unavailable in this preview."),
        );
      document.addEventListener("click", (event) => {
        if (!event.target.closest(".action-wrap"))
          document
            .querySelectorAll(".dropdown")
            .forEach((dropdown) => dropdown.classList.remove("open"));
      });
      const gateEvents = {
        "Mixer 1": [
          ["14:25:00", "Closed"],
          ["14:24:10", "Open"],
          ["14:20:16", "Closed"],
          ["14:18:04", "Open"],
        ],
        "Mixer 2": [
          ["14:33:12", "Open"],
          ["14:30:05", "Closed"],
          ["14:26:42", "Open"],
          ["14:22:17", "Closed"],
        ],
      };
      const gateCss = document.createElement("style");
      gateCss.textContent =
        ".signal-box.gate-open{background:#e9f8f1;border-color:#8dd5b6;cursor:pointer}.signal-box.gate-open .signal-value{color:#12845e}.signal-box.gate-closed{background:#fff0f2;border-color:#efb2bd;cursor:pointer}.signal-box.gate-closed .signal-value{color:#c42d49}.gate-modal-bg{position:fixed;inset:0;z-index:40;background:#08172d80;display:grid;place-items:center;padding:18px}.gate-modal{background:white;border-radius:16px;padding:22px;width:min(540px,100%);box-shadow:0 24px 70px #08172d55}.gate-event{display:flex;justify-content:space-between;padding:13px 4px;border-bottom:1px solid #edf0f5;font-size:12px}.gate-open-text{color:#12845e}.gate-closed-text{color:#c42d49}";
      document.head.append(gateCss);
      function tagGateBoxes() {
        document.querySelectorAll("#zoneContent .signal-box").forEach((box) => {
          if (
            box
              .querySelector(".signal-label")
              ?.textContent.trim()
              .toLowerCase() !== "discharge gate"
          )
            return;
          const open =
            box
              .querySelector(".signal-value")
              ?.textContent.trim()
              .toLowerCase() === "open";
          box.classList.toggle("gate-open", open);
          box.classList.toggle("gate-closed", !open);
          box.setAttribute("role", "button");
          box.tabIndex = 0;
          box.title = "Click to view gate history";
        });
      }
      new MutationObserver(tagGateBoxes).observe(
        document.getElementById("zoneContent"),
        { childList: true, subtree: true },
      );
      tagGateBoxes();
      const motorStateStyle = document.createElement("style");
      motorStateStyle.textContent = ".signal-box.motor-running{background:#e8f8f0;border-color:#73c9a2}.signal-box.motor-running .signal-value{color:#08794f;font-weight:800}.signal-box.motor-running .signal-value:before{content:'●';color:#13a36f;margin-right:6px}.signal-box.motor-stopped{background:#fff0f2;border-color:#ef9cab}.signal-box.motor-stopped .signal-value{color:#bd304b;font-weight:800}.signal-box.motor-stopped .signal-value:before{content:'●';color:#e3465d;margin-right:6px}";
      document.head.append(motorStateStyle);
      function tagMixerMotorBoxes() {
        document.querySelectorAll("#zoneContent .signal-box").forEach((box) => {
          const label = box.querySelector(".signal-label")?.textContent.trim().toLowerCase();
          if (label !== "mixer motor") return;
          const running = box.querySelector(".signal-value")?.textContent.trim().toLowerCase() === "running";
          box.classList.toggle("motor-running", running);
          box.classList.toggle("motor-stopped", !running);
        });
      }
      tagMixerMotorBoxes();
      new MutationObserver(tagMixerMotorBoxes).observe(
        document.getElementById("zoneContent"),
        { childList: true, subtree: true },
      );
      function showGateHistory(box) {
        const mixer =
          box
            .closest(".machine-card")
            ?.querySelector(".machine-name")
            ?.textContent.trim() || "Mixer";
        const events = gateEvents[mixer] || [];
        const current =
          box.querySelector(".signal-value")?.textContent.trim() || "Unknown";
        const modal = document.createElement("div");
        modal.className = "gate-modal-bg";
        modal.innerHTML =
          '<section class="gate-modal" role="dialog" aria-modal="true"><header style="display:flex;justify-content:space-between;align-items:start"><div><strong style="font-size:16px">Discharge gate history</strong><div style="color:#718096;font-size:11px;margin-top:5px">' +
          mixer +
          " · current state: " +
          current +
          '</div></div><button class="modal-close" aria-label="Close">×</button></header><div style="font-size:9px;color:#8793a4;margin-top:14px">MIXER SIGNAL EVENTS · LATEST FIRST</div>' +
          events
            .map(
              (e) =>
                '<div class="gate-event"><b class="' +
                (e[1] === "Open" ? "gate-open-text" : "gate-closed-text") +
                '">Gate ' +
                (e[1] === "Open" ? "opened" : "closed") +
                "</b><time>" +
                e[0] +
                "</time></div>",
            )
            .join("") +
          "</section>";
        modal.addEventListener("click", (e) => {
          if (e.target === modal || e.target.closest(".modal-close"))
            modal.remove();
        });
        document.body.append(modal);
        modal.querySelector(".modal-close").focus();
      }
      document.addEventListener("click", (e) => {
        const box = e.target.closest("#zoneContent .signal-box[role=button]");
        if (
          box &&
          box
            .querySelector(".signal-label")
            ?.textContent.trim()
            .toLowerCase() === "discharge gate"
        )
          showGateHistory(box);
      });
      document.addEventListener("keydown", (e) => {
        const box = e.target.closest?.("#zoneContent .signal-box[role=button]");
        if (
          box &&
          box
            .querySelector(".signal-label")
            ?.textContent.trim()
            .toLowerCase() === "discharge gate" &&
          ["Enter", " "].includes(e.key)
        ) {
          e.preventDefault();
          showGateHistory(box);
        }
      });
      const processDemoStyle = document.createElement('style');
processDemoStyle.textContent = '.process-panel{background:#fff;border:1px solid #dfe7f2;border-radius:14px;padding:18px;margin-top:16px;box-shadow:0 8px 22px rgba(17,39,77,.04)}.process-panel h3{margin:0;font-size:14px;color:#10223e}.process-sub{font-size:11px;color:#71829b;margin:5px 0 14px}.process-table{width:100%;border-collapse:collapse;font-size:11px}.process-table th{text-align:left;color:#7687a0;font-size:9px;text-transform:uppercase;padding:9px;border-bottom:1px solid #e9eef5}.process-table td{padding:10px 9px;border-bottom:1px solid #edf1f6;color:#253752}.process-table tr:last-child td{border-bottom:0}.qr-chip{display:inline-flex;padding:4px 7px;border-radius:6px;background:#eef4ff;color:#315fde;font-size:10px;font-weight:700}.timeline-card{margin-top:12px;padding:12px;border:1px solid #e5ecf5;border-radius:10px;background:#fbfcfe}.timeline-top{display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:11px;font-weight:700;color:#173051}.timeline-note{font-size:10px;color:#73839a;margin-top:5px}.timeline-track{height:13px;display:flex;gap:3px;margin:12px 0 6px}.timeline-track span{display:block;border-radius:4px}.timeline-track .run{background:#25b47a}.timeline-track .stop{background:#eb6574}.timeline-labels{display:flex;justify-content:space-between;font-size:9px;color:#8090a7}.timeline-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:9px;color:#73839a;margin-top:10px}.timeline-legend i{display:inline-block;width:7px;height:7px;border-radius:2px;margin-right:4px}.process-state{margin-top:10px;padding:8px 9px;border-radius:8px;background:#f2f6ff;color:#3157b5;font-size:10px;font-weight:700}.process-state.ready,.process-state.discharge{background:#e8f8f0;color:#12845e}.process-state.cleaning{background:#fff6e9;color:#a86700}.process-mobile-note{font-size:10px;color:#71829b;margin-top:12px}@media(max-width:800px){.process-panel{overflow-x:auto}.process-table{min-width:680px}}';
document.head.append(processDemoStyle);
document.addEventListener('input',event=>{const input=event.target.closest('.output-search');if(!input)return;const term=input.value.trim().toLowerCase();input.closest('.powder-output-panel').querySelectorAll('tbody tr').forEach(row=>{row.hidden=!row.textContent.toLowerCase().includes(term);});});
function renderMifadProcessDemo(){
 const zone=document.getElementById('zoneContent'); if(!zone)return;
 const stage=panel.dataset.stage;
 if(stage==='dispensing'&&!zone.querySelector('.qr-scale-panel')){
  const rows=[['Wheat flour','RAW-FLR-024','WGT-2411-018','25.0 kg','14:02:18','JO-ERP-26091 · B-26091-02','R1_Mix1','Added to batch','added-to-batch'],['Powdered sugar','RAW-SUG-118','WGT-2411-019','10.0 kg','14:06:42','JO-ERP-26091 · B-26091-02','R1_Mix1','Added to batch','added-to-batch'],['Milk powder','RAW-MLK-061','WGT-2411-020','8.5 kg','14:18:05','—','—','Ready to load','ready-to-load'],['Cocoa powder','RAW-COC-032','WGT-2411-021','6.0 kg','14:21:33','JO-ERP-26094 · B-26094-01','R2_Mix1','Added to batch','added-to-batch']];
  const html='<section class="process-panel qr-scale-panel"><h3>Material weighing &amp; QR registration</h3><div class="process-sub">The scale records the weight and time, then a new QR identifies the weighed pack. Scanning that new QR at a mixer links it to the Job Order and batch.</div><table class="process-table"><thead><tr><th>Raw material</th><th>Original material QR</th><th>Weighed-pack QR</th><th>Scale weight</th><th>Weighed at</th><th>Job Order / batch</th><th>Mixer</th><th>Current step</th></tr></thead><tbody>'+rows.map(r=>'<tr><td><b>'+r[0]+'</b></td><td><span class="qr-chip">'+r[1]+'</span></td><td><span class="qr-chip new-qr">'+r[2]+'</span></td><td><b>'+r[3]+'</b></td><td>'+r[4]+'</td><td>'+r[5]+'</td><td>'+r[6]+'</td><td><span class="scan-status '+r[8]+'">'+r[7]+'</span></td></tr>').join('')+'</tbody></table><div class="process-mobile-note">A weighed pack stays ready until its new QR is scanned at the selected mixer.</div></section>';
  zone.insertAdjacentHTML('beforeend',html);
 }
 if(stage==='finished'&&!zone.querySelector('.powder-output-panel')){
  const rows=[['JO-ERP-26091','Chocolate Cream Biscuit','BIS-CR-180','B-26091-02','Room 1 · Filling Machine 1','24.80 kg','14:36:08'],['JO-ERP-26091','Chocolate Cream Biscuit','BIS-CR-180','B-26091-02','Room 1 · Filling Machine 1','25.10 kg','14:37:22'],['JO-ERP-26091','Chocolate Cream Biscuit','BIS-CR-180','B-26091-02','Room 1 · Filling Machine 1','24.95 kg','14:38:41'],['JO-ERP-26094','Classic Tea Biscuit','BIS-TEA-100','B-26094-01','Room 2 · Filling Machine 2','25.00 kg','14:40:03'],['JO-ERP-26094','Classic Tea Biscuit','BIS-TEA-100','B-26094-01','Room 2 · Filling Machine 2','24.70 kg','14:41:16']];
  const html='<section class="process-panel powder-output-panel"><h3>Powder sack filling · scale readings</h3><div class="process-sub">Each finished sack is linked to its Job Order, product, SKU, batch and filling machine. The scale records its weight and time.</div><div class="output-search-wrap" style="display:flex;justify-content:flex-end;margin:10px 0 4px"><input class="output-search" type="search" placeholder="Search Job Order, SKU or batch" aria-label="Search Job Order, SKU or batch" style="box-sizing:border-box;width:min(360px,100%);height:36px;padding:0 12px;border:1px solid #dbe5f2;border-radius:9px;font:inherit;color:#173051;outline:none"></div><table class="process-table"><thead><tr><th>Job Order</th><th>Product / SKU</th><th>Batch</th><th>Filling machine</th><th>Sack weight</th><th>Weighed at</th></tr></thead><tbody>'+rows.map(r=>'<tr><td><b>'+r[0]+'</b></td><td><b>'+r[1]+'</b><small style="display:block;color:#71829b;font-size:9px;margin-top:3px">'+r[2]+'</small></td><td><b>'+r[3]+'</b></td><td>'+r[4]+'</td><td><b>'+r[5]+'</b></td><td>'+r[6]+'</td></tr>').join('')+'</tbody></table><div class="process-mobile-note">Finished-product scale readings are separate from incoming raw-material sack QR events.</div></section>';
  zone.insertAdjacentHTML('beforeend',html);
 }
 if(stage==='production'){
  zone.querySelectorAll('.machine-card').forEach(card=>{
   if(!card.querySelector('.machine-name')||card.querySelector('.mifad-timeline'))return;
   const name=card.querySelector('.machine-name').textContent.trim(); if(!name.toLowerCase().includes('mixer'))return;
   const motor=Array.from(card.querySelectorAll('.signal-box')).find(b=>b.querySelector('.signal-label')?.textContent.toLowerCase().includes('motor'));
   const gate=Array.from(card.querySelectorAll('.signal-box')).find(b=>b.querySelector('.signal-label')?.textContent.toLowerCase().includes('gate'));
   const running=(motor?.querySelector('.signal-value')?.textContent||'').toLowerCase().includes('running');
   const gateOpen=(gate?.querySelector('.signal-value')?.textContent||'').toLowerCase().includes('open');
   const room=(card.querySelector('.machine-id')?.textContent||'').toLowerCase().startsWith('r2')?'Room 2':'Room 1';
   const filler=room==='Room 1'?'Filling Machine 1':'Filling Machine 2';
   const current=running?'14 min':'00 min';
   const timeline='<div class="timeline-card mifad-timeline"><div class="timeline-top"><span>Motor status timeline · '+room+'</span><span>08:00–16:00</span></div><div class="timeline-note">Continuous run now: <b>'+current+'</b></div><div class="timeline-track" aria-label="Motor status timeline"><span class="run" style="width:22%"></span><span class="stop" style="width:9%"></span><span class="run" style="width:37%"></span><span class="stop" style="width:8%"></span><span class="run" style="width:24%"></span></div><div class="timeline-labels"><span>08:00</span><span>10:00</span><span>12:00</span><span>14:00</span><span>16:00</span></div><div class="timeline-legend"><span><i style="background:#25b47a"></i>Motor running</span><span><i style="background:#eb6574"></i>Motor stopped · timer reset</span><span><i style="background:#f3a62f"></i>Discharge gate open</span></div></div>';
   card.insertAdjacentHTML('beforeend',timeline);
  });
 }
}
const processObserver=new MutationObserver(()=>{tagGateBoxes();renderMifadProcessDemo();});
processObserver.observe(document.getElementById('zoneContent'),{childList:true,subtree:true});
renderMifadProcessDemo();
const clock = document.getElementById("clock");
  function renderFillingMachinePreview() {
    document.querySelectorAll("#zoneContent .machine-card").forEach((card) => {
      const name = card.querySelector(".machine-name")?.textContent.trim() || "";
      if (!/^Filling Machine/i.test(name) || card.dataset.fillingPreviewApplied) return;

      const isOpen = /1$/.test(name);
      card.dataset.fillingPreviewApplied = "true";
      card.querySelectorAll("*").forEach((element) => {
        if (element.children.length !== 0) return;
        const text = element.textContent.trim();
        if (text === "No live data") element.remove();
        if (text === "Filling-machine signals are not available in this preview.") {
          element.textContent = "Machine state is waiting for its next signal.";
        }
      });

      const status = document.createElement("div");
      status.className = "filling-demo-status";
      status.innerHTML = '<span class="filling-demo-dot"></span><strong></strong><small>Current state</small>';
      status.querySelector("strong").textContent = isOpen ? "Open" : "Closed";
      status.classList.add(isOpen ? "is-open" : "is-closed");
      card.append(status);
    });
  }

  const fillingPreviewStyle = document.createElement("style");
  fillingPreviewStyle.textContent = ".filling-demo-status{display:flex;align-items:center;gap:7px;margin-top:12px;padding:9px 11px;border-radius:9px;font-size:11px}.filling-demo-status small{margin-left:auto;font-size:9px;color:#74839a}.filling-demo-dot{width:7px;height:7px;border-radius:50%}.filling-demo-status.is-open{background:#e9f8f1;color:#12845e}.filling-demo-status.is-open .filling-demo-dot{background:#16a36f}.filling-demo-status.is-closed{background:#fff0f2;color:#c42d49}.filling-demo-status.is-closed .filling-demo-dot{background:#e3465d}";
  document.head.append(fillingPreviewStyle);
  renderFillingMachinePreview();
  new MutationObserver(renderFillingMachinePreview).observe(document.getElementById("zoneContent"), { childList: true, subtree: true });
      function removeSampleLabels() {
        document.querySelectorAll(".demo-note, .iot-note, .process-mobile-note, .filling-demo-status small").forEach((label) => label.remove());
        document.querySelectorAll("#zoneContent .timeline-top span").forEach((label) => {
          const currentText = label.textContent;
          const cleanedText = currentText.replace(/\s*[·-]\s*sample\s*$/i, "");
          if (cleanedText !== currentText) label.textContent = cleanedText;
        });
        document.querySelectorAll(".empty-copy").forEach((label) => {
          if (/sample state|not live machine data/i.test(label.textContent)) label.remove();
        });
        document.querySelectorAll("#zoneContent *, .gate-modal *").forEach((element) => {
          if (element.children.length !== 0) return;
          const text = element.textContent.trim();
          if (/^sample\b/i.test(text)) {
            element.remove();
          } else if (/\bsample\b/i.test(text)) {
            element.textContent = text.replace(/\bsample\b\s*/gi, "").trim();
          }
        });
        document.querySelectorAll(".gate-modal div").forEach((label) => {
          if (/^SAMPLE IOT EVENTS/i.test(label.textContent.trim())) label.textContent = "GATE EVENTS · LATEST FIRST";
        });
      }
      removeSampleLabels();
      new MutationObserver(removeSampleLabels).observe(document.body, { childList: true, subtree: true });

  function updateClock() {
        clock.textContent = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
      }
      updateClock();
      setInterval(updateClock, 1000);

/* mifad-order-workbench-interactions */
(function(){
  const orderRows=[...document.querySelectorAll('.job-order-row')];
  const statusFilter=document.getElementById('jobOrderStateFilter');
  const searchField=document.getElementById('jobOrderSearch');
  document.querySelectorAll('.order-expand').forEach((button)=>{
    button.addEventListener('click',()=>{
      const panel=document.getElementById(button.dataset.target);
      if(!panel)return;
      const expanded=button.getAttribute('aria-expanded')==='true';
      panel.hidden=expanded;
      button.setAttribute('aria-expanded',String(!expanded));
      button.textContent=expanded?'View batches':'Hide batches';
    });
  });
  function filterOrders(){
    const state=statusFilter?.value||'all';
    const query=(searchField?.value||'').trim().toLowerCase();
    orderRows.forEach((row)=>{
      const matchesState=state==='all'||row.dataset.status===state;
      const matchesQuery=!query||(row.dataset.search||row.textContent).toLowerCase().includes(query);
      const visible=matchesState&&matchesQuery;
      row.hidden=!visible;
      if(!visible){
        const detail=document.getElementById(row.dataset.detail);
        const button=row.querySelector('.order-expand');
        if(detail)detail.hidden=true;
        if(button){button.setAttribute('aria-expanded','false');button.textContent='View batches';}
      }
    });
  }
  statusFilter?.addEventListener('change',filterOrders);
  searchField?.addEventListener('input',filterOrders);
})();

/* mifad-job-order-page */
(function(){
  const main = document.getElementById('mifad-expert');
  const content = main && main.querySelector('.content');
  const workbench = main && main.querySelector('.order-workbench');
  const expertNav = document.querySelector('.nav-link[data-nav="MIFAD Expert"]');
  if (!main || !content || !workbench || !expertNav) return;
  const style = document.createElement('style');
  style.textContent = '.job-order-nav{margin-left:12px;width:calc(100% - 12px);padding-left:26px!important;font-size:12px}.job-order-nav:before{content:"";position:absolute;left:12px;width:5px;height:5px;border-radius:50%;background:#9aabc2}.order-overview-card{background:#fff;border:1px solid #dfe7f2;border-radius:14px;padding:18px 20px;margin:18px 0;box-shadow:0 8px 22px rgba(17,39,77,.04)}.order-overview-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:16px}.order-overview-eyebrow{font-size:9px;letter-spacing:.12em;font-weight:800;color:#3166e8;text-transform:uppercase}.order-overview-head h2{margin:5px 0 0;font-size:17px;color:#12243d}.order-overview-head p{margin:5px 0 0;color:#73839b;font-size:11px}.order-overview-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.order-overview-metric{border:1px solid #e2eaf5;border-radius:10px;padding:12px;background:#fbfcff}.order-overview-metric span{display:block;font-size:10px;color:#71829b}.order-overview-metric strong{display:block;margin-top:5px;font-size:22px;color:#173c83}.order-overview-metric small{display:block;margin-top:4px;font-size:9px;color:#8291a6}.job-orders-page{grid-column:1/-1;width:100%;min-width:0}.job-orders-page .order-workbench{margin:0}.job-order-actions{display:flex;align-items:center;gap:9px;flex-wrap:wrap;justify-content:flex-end}.job-add-button,.job-open-button{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:0;border-radius:8px;background:#2f66e8;color:#fff;padding:10px 14px;font:inherit;font-size:11px;font-weight:700;cursor:pointer;box-shadow:0 5px 12px rgba(47,102,232,.18)}.job-open-button{background:#f0f5ff;color:#2f66e8;border:1px solid #d8e4ff;box-shadow:none}.job-order-page-intro{margin:0 0 14px}.job-order-page-intro span{font-size:9px;letter-spacing:.12em;font-weight:800;color:#3166e8}.job-order-page-intro h1{font-size:22px;margin:5px 0;color:#152b4b}.job-order-page-intro p{margin:0;color:#70829a;font-size:11px}.job-order-modal{position:fixed;inset:0;z-index:90;background:rgba(8,23,45,.48);display:grid;place-items:center;padding:20px}.job-order-modal[hidden]{display:none}.job-order-dialog{box-sizing:border-box;width:min(620px,100%);background:#fff;border-radius:16px;box-shadow:0 24px 70px rgba(8,23,45,.28);padding:22px}.job-order-dialog header{display:flex;justify-content:space-between;align-items:start;margin-bottom:18px}.job-order-dialog h2{margin:0;color:#142747;font-size:18px}.job-order-dialog header p{margin:5px 0 0;color:#71829b;font-size:11px}.job-order-close{border:1px solid #dfe7f2;background:#fff;border-radius:8px;width:32px;height:32px;font-size:20px;color:#60728d;cursor:pointer}.job-order-form{display:grid;gap:13px}.job-order-form label{display:grid;gap:6px;font-size:10px;font-weight:700;color:#526784}.job-order-form input{box-sizing:border-box;width:100%;height:40px;border:1px solid #d9e3f0;border-radius:8px;padding:0 11px;font:inherit;font-size:12px;color:#203554;outline:none}.job-order-form input:focus{border-color:#3674f5;box-shadow:0 0 0 3px #3674f51c}.job-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.job-form-error{min-height:14px;color:#bd304b;font-size:10px}.job-form-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:3px}.job-cancel-button{border:1px solid #d9e3f0;border-radius:8px;background:#fff;padding:10px 14px;color:#526784;font:inherit;font-size:11px;font-weight:700;cursor:pointer}.new-job-order-row td{background:#fbfdff}.job-state-badge{display:inline-flex;padding:5px 9px;border-radius:999px;background:#eef3fb;color:#61738c;font-size:9px;font-weight:800}.new-batch-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px;padding:4px 0 10px}.new-batch-card{border:1px solid #e1e9f3;border-radius:9px;padding:11px;background:#fff}.new-batch-card strong{font-size:11px;color:#1d3558}.new-batch-card span{display:block;margin-top:5px;font-size:10px;color:#7a8aa1}.new-batch-card b{display:inline-block;margin-top:9px;padding:4px 7px;border-radius:999px;background:#f1f4f8;color:#64758d;font-size:9px}@media(max-width:900px){.order-overview-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.job-order-actions{justify-content:flex-start}.job-form-grid{grid-template-columns:1fr}}@media(max-width:600px){.order-overview-card{padding:14px}.order-overview-head{align-items:flex-start;flex-direction:column}.job-order-page-intro h1{font-size:18px}}';
  document.head.appendChild(style);
  const summary = document.createElement('section');
  summary.className = 'order-overview-card'; summary.hidden = true;
  summary.innerHTML = '<div class="order-overview-head"><div><div class="order-overview-eyebrow">PRODUCTION CONTROL</div><h2>Job Order monitoring</h2><p>Track order progress here; open the Job Order page for batch details.</p></div><button type="button" class="job-open-button"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> View Job Orders</button></div><div class="order-overview-grid"><div class="order-overview-metric"><span>Open Job Orders</span><strong data-order-summary="orders">03</strong><small>ERP and manual orders</small></div><div class="order-overview-metric"><span>Batches</span><strong data-order-summary="batches">06</strong><small>Across open orders</small></div><div class="order-overview-metric"><span>Weighed packs ready</span><strong data-order-summary="ready">01</strong><small>Waiting for mixer scan</small></div><div class="order-overview-metric"><span>Batches in execution</span><strong data-order-summary="active">01</strong><small>Mixing or discharge</small></div></div>';
  workbench.parentElement.insertBefore(summary, workbench);
  const page = document.createElement('section');
  page.id = 'job-orders-page'; page.className = 'job-orders-page'; page.hidden = true;
  const intro = document.createElement('header'); intro.className = 'job-order-page-intro';
  intro.innerHTML = '<span>EXPERT / PRODUCTION CONTROL</span><h1>Job Orders &amp; Batches</h1><p>Follow ERP orders or create a manual order, then track every batch.</p>';
  page.append(intro, workbench); content.appendChild(page);
  const nav = expertNav.cloneNode(true);
  nav.href = '#job-orders'; nav.dataset.nav = 'Job Order'; nav.classList.remove('active'); nav.classList.add('job-order-nav');
  nav.innerHTML = '<i class="fa-solid fa-clipboard-list" aria-hidden="true"></i><span>Job Order</span>'; expertNav.after(nav);
  const dashboardNodes = Array.from(content.children).filter((node) => node !== page);
  const originalHidden = new Map(dashboardNodes.map((node) => [node, node.hidden]));
  function showExpert(){ page.hidden=true; dashboardNodes.forEach((node)=>{node.hidden=originalHidden.get(node);}); document.querySelectorAll('.nav-link').forEach((item)=>item.classList.remove('active')); expertNav.classList.add('active'); }
  function showOrders(event){ if(event)event.preventDefault(); dashboardNodes.forEach((node)=>{node.hidden=true;}); page.hidden=false; document.querySelectorAll('.nav-link').forEach((item)=>item.classList.remove('active')); nav.classList.add('active'); }
  expertNav.addEventListener('click', showExpert); nav.addEventListener('click', showOrders); summary.querySelector('.job-open-button').addEventListener('click', showOrders);
  const header = workbench.querySelector('.order-workbench-header');
  const policyBadge = header && header.querySelector('.order-policy-badge');
  const actions = document.createElement('div'); actions.className='job-order-actions'; if(policyBadge)actions.appendChild(policyBadge);
  const addButton=document.createElement('button'); addButton.type='button'; addButton.className='job-add-button'; addButton.innerHTML='<i class="fa-solid fa-plus" aria-hidden="true"></i> Add Job Order'; actions.appendChild(addButton); if(header)header.appendChild(actions);
  const modal=document.createElement('div'); modal.className='job-order-modal'; modal.hidden=true;
  modal.innerHTML='<section class="job-order-dialog" role="dialog" aria-modal="true" aria-labelledby="jobOrderFormTitle"><header><div><h2 id="jobOrderFormTitle">Add Job Order</h2><p>Create a manual order for one SKU and split it into planned batches.</p></div><button type="button" class="job-order-close" aria-label="Close">×</button></header><form class="job-order-form"><label>Job Order ID<input name="jobId" required placeholder="JO-MAN-26109"></label><label>Product name<input name="product" required placeholder="Cocoa Biscuit"></label><div class="job-form-grid"><label>SKU<input name="sku" required placeholder="BIS-COC-200"></label><label>Target output (kg)<input name="output" type="number" min="0.01" step="0.01" required placeholder="400"></label></div><label>Number of batches<input name="batches" type="number" min="1" max="30" step="1" value="1" required></label><div class="job-form-error" role="alert"></div><div class="job-form-actions"><button type="button" class="job-cancel-button">Cancel</button><button type="submit" class="job-add-button">Create Job Order</button></div></form></section>';
  document.body.appendChild(modal); const form=modal.querySelector('form'); let manualSequence=109;
  function nextManualId(){return 'JO-MAN-'+String(new Date().getFullYear()).slice(-2)+String(manualSequence++).padStart(3,'0');}
  function closeModal(){modal.hidden=true;form.reset();modal.querySelector('.job-form-error').textContent='';}
  addButton.addEventListener('click',()=>{modal.hidden=false;form.elements.jobId.value=nextManualId();form.elements.product.focus();});
  modal.querySelector('.job-order-close').addEventListener('click',closeModal); modal.querySelector('.job-cancel-button').addEventListener('click',closeModal); modal.addEventListener('click',(event)=>{if(event.target===modal)closeModal();});
  document.addEventListener('keydown',(event)=>{if(event.key==='Escape'&&!modal.hidden)closeModal();});
  function esc(value){return String(value).replace(/[&<>"']/g,(char)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
  function updateSummary(){const rows=Array.from(workbench.querySelectorAll('.job-order-row'));const values={orders:rows.length,batches:rows.reduce((sum,row)=>sum+Number(row.dataset.batchCount||2),0),ready:rows.filter((row)=>row.dataset.status==='ready').length,active:rows.filter((row)=>row.dataset.status==='progress').length};Object.keys(values).forEach((key)=>{const node=summary.querySelector('[data-order-summary="'+key+'"]');if(node)node.textContent=String(values[key]).padStart(2,'0');});}
  function applyFilters(){const state=document.getElementById('jobOrderStateFilter')?.value||'all';const query=(document.getElementById('jobOrderSearch')?.value||'').trim().toLowerCase();workbench.querySelectorAll('.job-order-row').forEach((row)=>{const visible=(state==='all'||row.dataset.status===state)&&(!query||(row.dataset.search||row.textContent).toLowerCase().includes(query));row.hidden=!visible;if(!visible){const detail=document.getElementById(row.dataset.detail);if(detail)detail.hidden=true;const button=row.querySelector('.order-expand');if(button){button.setAttribute('aria-expanded','false');button.textContent='View batches';}}});}
  document.getElementById('jobOrderStateFilter')?.addEventListener('change',applyFilters);document.getElementById('jobOrderSearch')?.addEventListener('input',applyFilters);
  form.addEventListener('submit',(event)=>{event.preventDefault();const jobId=form.elements.jobId.value.trim().toUpperCase();const product=form.elements.product.value.trim();const sku=form.elements.sku.value.trim().toUpperCase();const output=Number(form.elements.output.value);const batchCount=Math.max(1,Number(form.elements.batches.value)||1);const error=modal.querySelector('.job-form-error');if(Array.from(workbench.querySelectorAll('.job-order-row')).some((row)=>row.textContent.toUpperCase().includes(jobId))){error.textContent='This Job Order ID already exists.';form.elements.jobId.focus();return;}const tbody=workbench.querySelector('.job-orders-table tbody');if(!tbody){error.textContent='The Job Order list is unavailable.';return;}const detailId='manualDetail'+Date.now();const shortCode=jobId.replace(/[^A-Z0-9]/g,'').slice(-6);const row=document.createElement('tr');row.className='job-order-row new-job-order-row';row.dataset.status='planned';row.dataset.detail=detailId;row.dataset.batchCount=String(batchCount);row.dataset.search=(jobId+' '+product+' '+sku).toLowerCase();row.innerHTML='<td><div class="jo-number">'+esc(jobId)+' <span class="jo-source manual">Manual · Job Order</span></div><div class="jo-sub">Created in Job Order</div></td><td><b>'+esc(product)+'</b><div class="jo-sub">'+esc(sku)+'</div></td><td>'+output.toLocaleString('en-US')+' kg</td><td><b>0 / '+batchCount+' complete</b><div class="jo-sub">'+batchCount+' planned</div></td><td><span class="job-state-badge">Planned</span></td><td>'+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit'}).format(new Date())+'</td><td><button type="button" class="order-expand" data-target="'+detailId+'" aria-expanded="false">View batches</button></td>';
  const detail=document.createElement('tr');detail.className='jo-detail-row';detail.id=detailId;detail.hidden=true;const batchCards=Array.from({length:batchCount},(_,index)=>'<article class="new-batch-card"><strong>Batch '+(index+1)+'</strong><span>'+esc(jobId)+' · '+esc(sku)+'</span><b>B-'+shortCode+'-'+String(index+1).padStart(2,'0')+' · Planned</b><span>Target output: '+(output/batchCount).toLocaleString('en-US',{maximumFractionDigits:2})+' kg</span></article>').join('');detail.innerHTML='<td colspan="7"><div class="jo-detail-content"><div class="jo-detail-top"><strong>Planned batches · '+batchCount+'</strong><span>Manual Job Order</span></div><div class="new-batch-grid">'+batchCards+'</div></div></td>';
  const expand=row.querySelector('.order-expand');expand.addEventListener('click',()=>{detail.hidden=!detail.hidden;const open=!detail.hidden;expand.setAttribute('aria-expanded',String(open));expand.textContent=open?'Hide batches':'View batches';});tbody.append(row,detail);updateSummary();applyFilters();closeModal();});
  updateSummary();
})();

/* mifad-mixer-job-batch-materials */
(function(){
const zone=document.getElementById('zoneContent');if(!zone)return;
const work={R1_Mix1:{order:'JO-ERP-26091',batch:'B-26091-02',sku:'BIS-CR-180',product:'Chocolate Cream Biscuit',productAr:'بسكويت كريم الشوكولاتة',state:'Running',stateAr:'يعمل',items:[['Wheat flour','دقيق قمح','RAW-FLR-024','25.0 kg','14:02:18'],['Powdered sugar','سكر بودرة','RAW-SUG-118','10.0 kg','14:06:42']]},R2_Mix1:{order:'JO-ERP-26094',batch:'B-26094-01',sku:'BIS-TEA-100',product:'Classic Tea Biscuit',productAr:'بسكويت الشاي الكلاسيك',state:'Waiting to start',stateAr:'في انتظار البدء',items:[['Milk powder','لبن بودرة','RAW-MLK-061','8.5 kg','14:18:05'],['Cocoa powder','كاكاو بودرة','RAW-COC-032','6.0 kg','14:21:33']]}};
const css=document.createElement('style');css.id='mifad-mixer-work-style';css.textContent='.mifad-mixer-work{margin:9px 0 11px;padding:9px;border:1px solid #dce7f6;border-radius:12px;background:#f8fbff;color:#10284c;font-family:inherit}.mifad-work-top{display:grid;grid-template-columns:1fr 1fr;gap:6px}.mifad-work-cell{min-width:0;padding:6px 7px;border:1px solid #e4ecf7;border-radius:8px;background:#fff}.mifad-work-label{display:block;margin-bottom:3px;color:#7185a3;font-size:8px;font-weight:800;letter-spacing:.04em}.mifad-work-value{display:block;overflow-wrap:anywhere;color:#142b4c;font-size:10px;font-weight:800;line-height:1.3}.mifad-work-product{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 7px;border:1px solid #e4ecf7;border-radius:8px;background:#fff}.mifad-work-product-name{min-width:0;overflow-wrap:anywhere;color:#142b4c;font-size:10px;font-weight:800}.mifad-work-sku{flex:none;padding:4px 5px;border-radius:6px;background:#edf3ff;color:#245ed5;font-size:8px;font-weight:800;white-space:nowrap}.mifad-work-state{display:flex;align-items:center;gap:5px;margin-top:6px;color:#4c6281;font-size:9px;font-weight:700}.mifad-work-dot{width:7px;height:7px;border-radius:50%;background:#18a874}.mifad-mixer-work[data-running="false"] .mifad-work-dot{background:#d99717}.mifad-material-heading{display:flex;justify-content:space-between;gap:6px;margin:9px 0 5px;color:#415b7d;font-size:8px;font-weight:800}.mifad-material-count{color:#7387a4}.mifad-material-list{display:grid;gap:4px;margin:0;padding:0;list-style:none}.mifad-material-row{display:grid;grid-template-columns:19px minmax(0,1fr) auto;align-items:center;gap:5px;min-width:0;padding:5px;border:1px solid #e7edf6;border-radius:8px;background:#fff}.mifad-material-index{display:grid;place-items:center;width:18px;height:18px;border-radius:6px;background:#edf3ff;color:#2864dc;font-size:8px;font-weight:900}.mifad-material-main{display:grid;gap:2px;min-width:0}.mifad-material-name{overflow-wrap:anywhere;color:#183456;font-size:9px;font-weight:800;line-height:1.2}.mifad-material-qr{overflow-wrap:anywhere;color:#7185a3;font-size:8px}.mifad-material-meta{display:grid;gap:2px;text-align:end;white-space:nowrap}.mifad-material-weight{color:#183456;font-size:9px;font-weight:800}.mifad-material-time{color:#7185a3;font-size:8px}[dir="rtl"] .mifad-material-meta{text-align:start}';document.head.appendChild(css);
const ar=()=>document.documentElement.dir==='rtl'||document.documentElement.lang.toLowerCase().startsWith('ar');
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
function panel(d,isAr){const box=el('section','mifad-mixer-work');box.dataset.running=d.state==='Running'?'true':'false';box.dataset.lang=isAr?'ar':'en';const top=el('div','mifad-work-top'),order=el('div','mifad-work-cell'),batch=el('div','mifad-work-cell'),product=el('div','mifad-work-product');order.append(el('span','mifad-work-label',isAr?'أمر التشغيل':'JOB ORDER'),el('strong','mifad-work-value',d.order));batch.append(el('span','mifad-work-label',isAr?'الباتش':'BATCH'),el('strong','mifad-work-value',d.batch));product.append(el('span','mifad-work-product-name',isAr?d.productAr:d.product),el('span','mifad-work-sku',d.sku));top.append(order,batch,product);box.append(top);const state=el('div','mifad-work-state');state.append(el('i','mifad-work-dot'),document.createTextNode(isAr?d.stateAr:d.state));box.append(state);const head=el('div','mifad-material-heading');head.append(el('span','',isAr?'الخامات المضافة · حسب ترتيب المسح':'MATERIALS ADDED · SCAN ORDER'),el('span','mifad-material-count',String(d.items.length)));box.append(head);const list=el('ol','mifad-material-list');d.items.forEach((m,i)=>{const row=el('li','mifad-material-row'),main=el('span','mifad-material-main'),meta=el('span','mifad-material-meta');row.append(el('span','mifad-material-index',String(i+1).padStart(2,'0')));main.append(el('strong','mifad-material-name',isAr?m[1]:m[0]),el('span','mifad-material-qr','QR · '+m[2]));meta.append(el('strong','mifad-material-weight',m[3]),el('span','mifad-material-time',m[4]));row.append(main,meta);list.append(row);});box.append(list);return box;}
function render(){const stage=document.getElementById('stagePanel');if(stage&&stage.dataset.stage!=='production')return;zone.querySelectorAll('.machine-card').forEach(card=>{const id=card.querySelector('.machine-id')?.textContent.trim().replace(/\s+/g,'');const d=work[id],anchor=card.querySelector('.machine-card-top');if(!d||!anchor)return;let live=card.querySelector('.mifad-live-block');if(!live){live=el('div','mifad-live-block');live.style.display='grid';live.style.gap='8px';live.style.marginTop='8px';anchor.insertAdjacentElement('afterend',live);}const signals=card.querySelector('.signal-grid');if(signals&&signals.parentElement!==live)live.append(signals);const timeline=card.querySelector('.mifad-timeline');if(timeline){const legend=timeline.querySelector('.timeline-legend');if(legend)legend.remove();if(timeline.parentElement!==live)live.append(timeline);}let details=card.querySelector('.mifad-mixer-work');const lang=ar()?'ar':'en';if(details&&details.dataset.lang!==lang){details.remove();details=null;}if(!details)details=panel(d,lang==='ar');if(live.nextElementSibling!==details)live.insertAdjacentElement('afterend',details);});}
new MutationObserver(render).observe(zone,{childList:true,subtree:true,characterData:true});render();
})();

/* mifad-third-room-layout */
(function(){const style=document.createElement("style");style.textContent=".room-grid.room-grid-three .room-card:nth-child(3) .machine-grid{grid-template-columns:1fr}";document.head.appendChild(style);})();

/* mifad-batches-job-orders-page */
(function(){
  const page=document.getElementById('job-orders-page');
  const intro=page&&page.querySelector('.job-order-page-intro');
  const workbench=page&&page.querySelector('.order-workbench');
  const nav=document.querySelector('.job-order-nav');
  if(!page||!intro||!workbench||!nav||page.dataset.batchPageReady)return;
  page.dataset.batchPageReady='true';
  const navLabel=nav.querySelector('span');if(navLabel)navLabel.textContent='Batches & Job Orders';
  intro.querySelector('span').textContent='EXPERT / PRODUCTION';
  intro.querySelector('h1').textContent='Batches & Job Orders';
  intro.querySelector('p').textContent='Review ERP batches and follow the material scan sequence through production.';
  const style=document.createElement('style');
  style.textContent=".batch-page-tabs{display:flex;gap:6px;margin:0 0 14px;padding:5px;border:1px solid #e1e9f4;border-radius:11px;background:#f8faff;width:max-content}.batch-page-tab{border:0;border-radius:8px;background:transparent;color:#637691;padding:9px 15px;font:inherit;font-size:11px;font-weight:800;cursor:pointer}.batch-page-tab[aria-selected=true]{background:#fff;color:#245ed5;box-shadow:0 2px 8px #18345b12}.batch-page-pane[hidden]{display:none!important}.batch-workspace{overflow:hidden;border:1px solid #dfe7f2;border-radius:14px;background:#fff;box-shadow:0 8px 22px rgba(17,39,77,.04)}.batch-workspace-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:18px 20px;border-bottom:1px solid #e7edf5}.batch-workspace-head h2{margin:0;color:#142747;font-size:17px}.batch-workspace-head p{margin:5px 0 0;color:#72839b;font-size:11px}.batch-readonly{display:inline-flex;align-items:center;gap:7px;white-space:nowrap;border:1px solid #d9e4f2;border-radius:8px;background:#f8faff;color:#526784;padding:8px 10px;font-size:10px;font-weight:800}.batch-readonly i{color:#637a9a}.batch-metrics{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;padding:14px 18px}.batch-metric{border:1px solid #e1e9f3;border-radius:10px;padding:11px 12px;background:#fbfcff}.batch-metric span{display:block;color:#71829b;font-size:9px}.batch-metric strong{display:block;margin-top:5px;color:#173c83;font-size:20px}.batch-metric small{display:block;margin-top:3px;color:#8291a6;font-size:9px}.batch-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 18px 13px;flex-wrap:wrap}.batch-view-switch{display:flex;gap:4px;padding:4px;border-radius:9px;background:#f1f5fb}.batch-view-button{border:0;border-radius:7px;background:transparent;color:#657892;padding:7px 10px;font:inherit;font-size:10px;font-weight:800;cursor:pointer}.batch-view-button[aria-pressed=true]{background:#fff;color:#245ed5;box-shadow:0 1px 5px #17305114}.batch-filters{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.batch-search,.batch-filter{box-sizing:border-box;height:35px;border:1px solid #dce5f1;border-radius:8px;background:#fff;padding:0 10px;color:#203554;font:inherit;font-size:10px;outline:none}.batch-search{width:min(250px,65vw)}.batch-filter:focus,.batch-search:focus{border-color:#3674f5;box-shadow:0 0 0 3px #3674f51c}.batch-table-wrap{overflow:auto;border-top:1px solid #e8eef6}.batch-table{width:100%;border-collapse:collapse;min-width:920px}.batch-table th{padding:10px 12px;text-align:left;background:#f8faff;color:#71829b;font-size:8px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.batch-table td{padding:11px 12px;border-top:1px solid #edf1f6;color:#344c6b;font-size:10px;vertical-align:middle}.batch-table tbody tr{cursor:pointer}.batch-table tbody tr:hover{background:#f8fbff}.batch-id{color:#1b3c71;font-weight:900}.batch-sub{display:block;margin-top:4px;color:#8391a6;font-size:9px}.batch-order{color:#214d9a;font-weight:800;white-space:nowrap}.batch-source{display:inline-flex;margin-left:5px;padding:3px 5px;border-radius:5px;background:#eef3fb;color:#62758f;font-size:8px;font-weight:800;white-space:nowrap}.batch-source.manual{background:#eaf7f1;color:#16825d}.batch-product{color:#1d3558;font-weight:800}.batch-sku{display:block;margin-top:4px;color:#7789a1;font-size:9px}.batch-output{color:#183456;font-weight:800;white-space:nowrap}.batch-progress{min-width:100px}.batch-progress-line{height:5px;margin-top:5px;border-radius:99px;background:#edf1f7;overflow:hidden}.batch-progress-line i{display:block;height:100%;border-radius:inherit;background:#2e69e8}.batch-state{display:inline-flex;padding:5px 8px;border-radius:99px;background:#edf2fa;color:#5d718d;font-size:8px;font-weight:900;white-space:nowrap}.batch-state.production{background:#e9f1ff;color:#285dc4}.batch-state.ready{background:#fff4dc;color:#a76400}.batch-state.finished{background:#e8f7ef;color:#16845e}.batch-state.delivered{background:#e8f7ef;color:#16705a}.batch-state.planned{background:#edf2fa;color:#5d718d}.batch-state.canceled{background:#fff0f2;color:#bb3e50}.batch-open-link{border:0;background:transparent;color:#2862dc;font:inherit;font-size:9px;font-weight:900;cursor:pointer;white-space:nowrap}.batch-empty{padding:30px 16px;text-align:center;color:#8090a7;font-size:11px}.batch-board{display:grid;grid-template-columns:repeat(6,minmax(220px,1fr));gap:10px;overflow:auto;padding:14px 18px 18px;border-top:1px solid #e8eef6}.batch-column{min-height:175px;border:1px solid #e2eaf4;border-radius:10px;background:#f8faff;padding:9px}.batch-column-title{display:flex;justify-content:space-between;align-items:center;margin:1px 2px 9px;color:#415977;font-size:10px;font-weight:900}.batch-column-count{display:grid;place-items:center;min-width:22px;height:22px;border-radius:99px;background:#fff;color:#60738f;font-size:9px}.batch-card{display:block;width:100%;margin-bottom:7px;padding:11px;border:1px solid #e1e9f3;border-radius:9px;background:#fff;text-align:left;cursor:pointer}.batch-card:hover{border-color:#adc7ff;box-shadow:0 5px 12px #1730510c}.batch-card-top{display:flex;justify-content:space-between;align-items:center;gap:6px}.batch-card-title{color:#1b3c71;font-size:10px;font-weight:900}.batch-card p{margin:8px 0 0;color:#243c5e;font-size:10px;font-weight:800}.batch-card small{display:block;margin-top:4px;color:#7b8ca4;font-size:9px}.batch-card-bottom{display:flex;justify-content:space-between;align-items:center;margin-top:9px;padding-top:8px;border-top:1px solid #edf1f6;color:#73839b;font-size:9px}.batch-history-note{padding:10px 18px;border-top:1px solid #e8eef6;color:#7788a0;font-size:9px}.batch-modal{position:fixed;inset:0;z-index:95;display:grid;place-items:center;padding:18px;background:rgba(8,23,45,.5)}.batch-modal[hidden]{display:none}.batch-dialog{box-sizing:border-box;width:min(680px,100%);max-height:min(88vh,800px);overflow:auto;border-radius:16px;background:#fff;box-shadow:0 24px 70px rgba(8,23,45,.28)}.batch-dialog-head{position:sticky;top:0;z-index:1;display:flex;justify-content:space-between;gap:12px;padding:18px 20px;border-bottom:1px solid #e7edf5;background:#fff}.batch-dialog-head h2{margin:0;color:#142747;font-size:17px}.batch-dialog-head p{margin:5px 0 0;color:#73839b;font-size:10px}.batch-close{flex:none;width:32px;height:32px;border:1px solid #dfe7f2;border-radius:8px;background:#fff;color:#60728d;font-size:20px;cursor:pointer}.batch-dialog-body{padding:16px 20px 20px}.batch-detail-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.batch-detail-cell{padding:10px;border:1px solid #e5ecf5;border-radius:9px;background:#fbfcff}.batch-detail-cell span{display:block;color:#7788a0;font-size:8px;font-weight:800;text-transform:uppercase;letter-spacing:.06em}.batch-detail-cell strong{display:block;margin-top:6px;color:#1c365a;font-size:10px;overflow-wrap:anywhere}.batch-scan-title{margin:18px 0 7px;color:#223c61;font-size:11px;font-weight:900}.batch-scan-help{margin:-2px 0 10px;color:#7889a0;font-size:9px}.batch-scan-list{display:grid;gap:7px;margin:0;padding:0;list-style:none}.batch-scan-row{display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:9px;padding:9px;border:1px solid #e6edf6;border-radius:9px;background:#fff}.batch-scan-index{display:grid;place-items:center;width:27px;height:27px;border-radius:8px;background:#edf3ff;color:#2864dc;font-size:9px;font-weight:900}.batch-scan-main strong{display:block;color:#213a5d;font-size:10px}.batch-scan-main small{display:block;margin-top:4px;color:#7a8da7;font-size:9px}.batch-scan-meta{text-align:right;white-space:nowrap}.batch-scan-meta strong{display:block;color:#213a5d;font-size:10px}.batch-scan-meta small{display:block;margin-top:4px;color:#7a8da7;font-size:9px}.batch-no-scans{padding:14px;border:1px dashed #d6e0ed;border-radius:9px;color:#7a8ba2;background:#fafcff;font-size:10px}.job-orders-pane .order-workbench{margin:0}.job-orders-pane .job-order-actions{width:100%}@media(max-width:1000px){.batch-metrics{grid-template-columns:repeat(3,minmax(0,1fr))}.batch-workspace-head{flex-direction:column}.batch-detail-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){.batch-metrics{grid-template-columns:repeat(2,minmax(0,1fr));padding:12px}.batch-toolbar{align-items:flex-start;padding:0 12px 12px}.batch-filters{width:100%}.batch-search{flex:1;min-width:150px}.batch-filter{flex:1}.batch-workspace-head{padding:15px}.batch-dialog-body{padding:13px}.batch-dialog-head{padding:14px}.batch-detail-grid{grid-template-columns:1fr 1fr}.batch-board{grid-template-columns:repeat(6,220px);padding:12px}.batch-scan-row{grid-template-columns:24px minmax(0,1fr) auto;gap:6px;padding:7px}.batch-scan-index{width:23px;height:23px}}";
  document.head.appendChild(style);
  const tabs=document.createElement('div');tabs.className='batch-page-tabs';tabs.setAttribute('role','tablist');
  const batchesTab=document.createElement('button');batchesTab.type='button';batchesTab.className='batch-page-tab';batchesTab.id='batch-list-tab';batchesTab.setAttribute('role','tab');batchesTab.setAttribute('aria-controls','batch-list-pane');batchesTab.textContent='Batches';
  const ordersTab=document.createElement('button');ordersTab.type='button';ordersTab.className='batch-page-tab';ordersTab.id='job-orders-tab';ordersTab.setAttribute('role','tab');ordersTab.setAttribute('aria-controls','job-orders-pane');ordersTab.textContent='Job Orders';
  tabs.append(batchesTab,ordersTab);
  const batchesPane=document.createElement('section');batchesPane.id='batch-list-pane';batchesPane.className='batch-page-pane';batchesPane.setAttribute('role','tabpanel');batchesPane.setAttribute('aria-labelledby',batchesTab.id);
  const ordersPane=document.createElement('section');ordersPane.id='job-orders-pane';ordersPane.className='batch-page-pane job-orders-pane';ordersPane.setAttribute('role','tabpanel');ordersPane.setAttribute('aria-labelledby',ordersTab.id);ordersPane.hidden=true;
  page.replaceChildren(intro,tabs,batchesPane,ordersPane);ordersPane.append(workbench);
  const batches=[
    {id:'B-26091-01',jo:'JO-ERP-26091',origin:'ERP',product:'Chocolate Cream Biscuit',sku:'BIS-CR-180',target:400,actual:400,status:'Finished',machine:'Room 1 · Mixer 1',updated:'14:08',scans:[['Wheat flour','RAW-FLR-024','25.0 kg','14:02:18'],['Powdered sugar','RAW-SUG-118','10.0 kg','14:06:42']]},
    {id:'B-26091-02',jo:'JO-ERP-26091',origin:'ERP',product:'Chocolate Cream Biscuit',sku:'BIS-CR-180',target:400,actual:248,status:'In Production',machine:'Room 1 · Mixer 1',updated:'14:22',scans:[['Wheat flour','RAW-FLR-024','25.0 kg','14:02:18'],['Powdered sugar','RAW-SUG-118','10.0 kg','14:06:42']]},
    {id:'B-26091-03',jo:'JO-ERP-26091',origin:'ERP',product:'Chocolate Cream Biscuit',sku:'BIS-CR-180',target:400,actual:0,status:'Planned',machine:'Not assigned',updated:'13:55',scans:[]},
    {id:'B-26094-01',jo:'JO-ERP-26094',origin:'ERP',product:'Classic Tea Biscuit',sku:'BIS-TEA-100',target:400,actual:400,status:'Ready to Load',machine:'Awaiting mixer scan',updated:'14:18',scans:[['Milk powder','RAW-MLK-061','8.5 kg','14:18:05'],['Cocoa powder','RAW-COC-032','6.0 kg','14:21:33']]},
    {id:'B-26094-02',jo:'JO-ERP-26094',origin:'ERP',product:'Classic Tea Biscuit',sku:'BIS-TEA-100',target:400,actual:0,status:'Planned',machine:'Not assigned',updated:'14:18',scans:[]},
    {id:'B-26108-01',jo:'JO-MAN-26108',origin:'Manual',product:'Cocoa Biscuit',sku:'BIS-COC-200',target:400,actual:0,status:'Planned',machine:'Not assigned',updated:'13:55',scans:[]}
  ];
  const workspace=document.createElement('section');workspace.className='batch-workspace';
  const head=document.createElement('header');head.className='batch-workspace-head';
  const headCopy=document.createElement('div');const h2=document.createElement('h2');h2.textContent='Batch Management';const p=document.createElement('p');p.textContent='Every batch is linked to its Job Order, SKU and material scan sequence.';headCopy.append(h2,p);
  const readonly=document.createElement('span');readonly.className='batch-readonly';readonly.innerHTML='<i class="fa-solid fa-lock" aria-hidden="true"></i> ERP Batches · View only';head.append(headCopy,readonly);
  const metrics=document.createElement('div');metrics.className='batch-metrics';
  const toolbar=document.createElement('div');toolbar.className='batch-toolbar';
  const viewSwitch=document.createElement('div');viewSwitch.className='batch-view-switch';viewSwitch.setAttribute('aria-label','Batch view');
  const tableViewButton=document.createElement('button');tableViewButton.type='button';tableViewButton.className='batch-view-button';tableViewButton.textContent='Table';
  const boardViewButton=document.createElement('button');boardViewButton.type='button';boardViewButton.className='batch-view-button';boardViewButton.textContent='Board';
  const historyViewButton=document.createElement('button');historyViewButton.type='button';historyViewButton.className='batch-view-button';historyViewButton.textContent='History';viewSwitch.append(tableViewButton,boardViewButton,historyViewButton);
  const filters=document.createElement('div');filters.className='batch-filters';
  const search=document.createElement('input');search.className='batch-search';search.type='search';search.placeholder='Search batch, Job Order, product or SKU';search.setAttribute('aria-label','Search batches');
  const statusFilter=document.createElement('select');statusFilter.className='batch-filter';statusFilter.setAttribute('aria-label','Filter by status');[['all','All statuses'],['Planned','Planned'],['Ready to Load','In Progress'],['In Production','Production'],['Canceled','Canceled'],['Finished','Finished'],['Delivered','Delivered']].forEach(function(option){const node=document.createElement('option');node.value=option[0];node.textContent=option[1];statusFilter.append(node);});
  const sourceFilter=document.createElement('select');sourceFilter.className='batch-filter';sourceFilter.setAttribute('aria-label','Filter by source');[['all','All sources'],['ERP','ERP batches'],['Manual','Manual batches']].forEach(function(option){const node=document.createElement('option');node.value=option[0];node.textContent=option[1];sourceFilter.append(node);});
  filters.append(search,statusFilter,sourceFilter);toolbar.append(viewSwitch,filters);
  const tableWrap=document.createElement('div');tableWrap.className='batch-table-wrap';
  const table=document.createElement('table');table.className='batch-table';table.innerHTML='<thead><tr><th>Batch</th><th>Job Order</th><th>Product / SKU</th><th>Mixer</th><th>Output</th><th>Status</th><th>Materials</th><th>Updated</th><th></th></tr></thead><tbody></tbody>';tableWrap.append(table);
  const board=document.createElement('div');board.className='batch-board';board.hidden=true;
  const historyNote=document.createElement('div');historyNote.className='batch-history-note';historyNote.hidden=true;historyNote.textContent='History shows completed batches. Open a batch to review its ordered material scans.';
  workspace.append(head,metrics,toolbar,tableWrap,board,historyNote);batchesPane.append(workspace);
  const modal=document.createElement('div');modal.className='batch-modal';modal.hidden=true;modal.innerHTML='<section class="batch-dialog" role="dialog" aria-modal="true" aria-labelledby="batchDialogTitle"><header class="batch-dialog-head"><div><h2 id="batchDialogTitle"></h2><p class="batch-dialog-subtitle"></p></div><button class="batch-close" type="button" aria-label="Close details">×</button></header><div class="batch-dialog-body"><div class="batch-detail-grid"></div><h3 class="batch-scan-title">Material scans · in scan order</h3><p class="batch-scan-help">The sequence reflects the order materials were scanned and added to the mixer.</p><ol class="batch-scan-list"></ol></div></section>';document.body.append(modal);
  function formatKg(value){return Number(value).toLocaleString('en-US',{maximumFractionDigits:1})+' kg';}
  function statusClass(status){return status==='In Production'?'production':status==='Ready to Load'?'ready':status==='Finished'?'finished':status==='Delivered'?'delivered':status==='Canceled'?'canceled':'planned';}
  function visibleBatches(){const query=search.value.trim().toLowerCase(),status=statusFilter.value,origin=sourceFilter.value;return batches.filter(function(batch){const text=[batch.id,batch.jo,batch.product,batch.sku,batch.machine,batch.origin,batch.status].join(' ').toLowerCase();return(!query||text.includes(query))&&(status==='all'||batch.status===status)&&(origin==='all'||batch.origin===origin);});}
  function metric(label,value,note){const card=document.createElement('div');card.className='batch-metric';const name=document.createElement('span');name.textContent=label;const number=document.createElement('strong');number.textContent=String(value).padStart(2,'0');const small=document.createElement('small');small.textContent=note;card.append(name,number,small);return card;}
  function buildMetrics(){metrics.replaceChildren(metric('Total batches',batches.length,'Across 3 Job Orders'),metric('In production',batches.filter(function(b){return b.status==='In Production';}).length,'Active on a mixer'),metric('Ready to load',batches.filter(function(b){return b.status==='Ready to Load';}).length,'Waiting for mixer scan'),metric('Planned',batches.filter(function(b){return b.status==='Planned';}).length,'Queued batches'),metric('Finished',batches.filter(function(b){return b.status==='Finished';}).length,'Completed batches'));}
  function openDetails(batch){const title=modal.querySelector('#batchDialogTitle');title.textContent=batch.id;modal.querySelector('.batch-dialog-subtitle').textContent=batch.origin==='ERP'?'ERP batch · View only':'Manual batch';const grid=modal.querySelector('.batch-detail-grid');grid.replaceChildren();[['Job Order',batch.jo],['Product',batch.product],['SKU',batch.sku],['Target output',formatKg(batch.target)],['Produced',formatKg(batch.actual)+' / '+formatKg(batch.target)],['Mixer / destination',batch.machine],['Status',batch.status],['Source',batch.origin==='ERP'?'ERP · View only':'Manual'],['Last updated',batch.updated]].forEach(function(pair){const cell=document.createElement('div');cell.className='batch-detail-cell';const label=document.createElement('span');label.textContent=pair[0];const value=document.createElement('strong');value.textContent=pair[1];cell.append(label,value);grid.append(cell);});const scans=modal.querySelector('.batch-scan-list');scans.replaceChildren();if(!batch.scans.length){const empty=document.createElement('li');empty.className='batch-no-scans';empty.textContent='No material bags have been scanned for this batch yet.';scans.append(empty);}else{batch.scans.forEach(function(scan,index){const row=document.createElement('li');row.className='batch-scan-row';const order=document.createElement('span');order.className='batch-scan-index';order.textContent=String(index+1).padStart(2,'0');const main=document.createElement('span');main.className='batch-scan-main';const name=document.createElement('strong');name.textContent=scan[0];const code=document.createElement('small');code.textContent='QR · '+scan[1];main.append(name,code);const meta=document.createElement('span');meta.className='batch-scan-meta';const weight=document.createElement('strong');weight.textContent=scan[2];const time=document.createElement('small');time.textContent=scan[3];meta.append(weight,time);row.append(order,main,meta);scans.append(row);});}modal.hidden=false;}
  function tableRow(batch){const row=document.createElement('tr');const percent=batch.target?Math.min(100,Math.round(batch.actual/batch.target*100)):0;row.innerHTML='<td><span class="batch-id"></span><span class="batch-sub"></span></td><td><span class="batch-order"></span><span class="batch-source"></span></td><td><span class="batch-product"></span><span class="batch-sku"></span></td><td></td><td><span class="batch-output"></span><div class="batch-progress"><span class="batch-sub"></span><div class="batch-progress-line"><i></i></div></div></td><td><span class="batch-state"></span></td><td></td><td></td><td><button type="button" class="batch-open-link">Details</button></td>';row.querySelector('.batch-id').textContent=batch.id;row.querySelector('.batch-sub').textContent=batch.origin==='ERP'?'ERP batch':'Manual batch';row.querySelector('.batch-order').textContent=batch.jo;const source=row.querySelector('.batch-source');source.textContent=batch.origin==='ERP'?'View only':'Manual';if(batch.origin==='Manual')source.classList.add('manual');row.querySelector('.batch-product').textContent=batch.product;row.querySelector('.batch-sku').textContent=batch.sku;row.children[3].textContent=batch.machine;row.querySelector('.batch-output').textContent=formatKg(batch.actual)+' / '+formatKg(batch.target);row.querySelector('.batch-progress .batch-sub').textContent=percent+'% complete';row.querySelector('.batch-progress-line i').style.width=percent+'%';const badge=row.querySelector('.batch-state');badge.textContent=batch.status;badge.classList.add(statusClass(batch.status));row.children[6].textContent=batch.scans.length+' scanned';row.children[7].textContent=batch.updated;row.addEventListener('click',function(){openDetails(batch);});row.querySelector('.batch-open-link').addEventListener('click',function(event){event.stopPropagation();openDetails(batch);});return row;}
  function card(batch){const button=document.createElement('button');button.type='button';button.className='batch-card';const top=document.createElement('div');top.className='batch-card-top';const id=document.createElement('strong');id.className='batch-card-title';id.textContent=batch.id;const state=document.createElement('span');state.className='batch-state '+statusClass(batch.status);state.textContent=({'Ready to Load':'In Progress','In Production':'Production'})[batch.status]||batch.status;top.append(id,state);const product=document.createElement('p');product.textContent=batch.product;const sku=document.createElement('small');sku.textContent=batch.jo+' · '+batch.sku;const bottom=document.createElement('div');bottom.className='batch-card-bottom';const output=document.createElement('span');output.textContent=formatKg(batch.actual)+' / '+formatKg(batch.target);const count=document.createElement('span');count.textContent=batch.scans.length+' material scans';bottom.append(output,count);button.append(top,product,sku,bottom);button.addEventListener('click',function(){openDetails(batch);});return button;}
  function render(){const mode=document.querySelector('.batch-view-button[aria-pressed=true]')?.textContent||'Table';let rows=visibleBatches();if(mode==='History')rows=rows.filter(function(batch){return batch.status==='Finished';});const body=table.querySelector('tbody');body.replaceChildren();if(!rows.length){const tr=document.createElement('tr');const td=document.createElement('td');td.colSpan=9;td.className='batch-empty';td.textContent=mode==='History'?'No finished batches match these filters.':'No batches match these filters.';tr.append(td);body.append(tr);}else rows.forEach(function(batch){body.append(tableRow(batch));});const groups=[['Planned','Planned'],['In Progress','Ready to Load'],['Production','In Production'],['Canceled','Canceled'],['Finished','Finished'],['Delivered','Delivered']];board.replaceChildren();groups.forEach(function(group){const column=document.createElement('section');column.className='batch-column';const heading=document.createElement('header');heading.className='batch-column-title';const label=document.createElement('span');label.textContent=group[0];const count=document.createElement('span');count.className='batch-column-count';const entries=rows.filter(function(batch){return batch.status===group[1];});count.textContent=String(entries.length);heading.append(label,count);column.append(heading);if(entries.length)entries.forEach(function(batch){column.append(card(batch));});else{const empty=document.createElement('div');empty.className='batch-empty';empty.textContent='No batches';column.append(empty);}board.append(column);});tableWrap.hidden=mode==='Board';board.hidden=mode!=='Board';historyNote.hidden=mode!=='History';[tableViewButton,boardViewButton,historyViewButton].forEach(function(button){button.setAttribute('aria-pressed',String(button.textContent===mode));});}
  [tableViewButton,boardViewButton,historyViewButton].forEach(function(button){button.addEventListener('click',render);});[search,statusFilter,sourceFilter].forEach(function(control){control.addEventListener(control===search?'input':'change',render);});
  function setTab(tab){const showOrders=tab===ordersTab;batchesPane.hidden=showOrders;ordersPane.hidden=!showOrders;batchesTab.setAttribute('aria-selected',String(!showOrders));ordersTab.setAttribute('aria-selected',String(showOrders));}
  batchesTab.addEventListener('click',function(){setTab(batchesTab);});ordersTab.addEventListener('click',function(){setTab(ordersTab);});
  modal.querySelector('.batch-close').addEventListener('click',function(){modal.hidden=true;});modal.addEventListener('click',function(event){if(event.target===modal)modal.hidden=true;});document.addEventListener('keydown',function(event){if(event.key==='Escape'&&!modal.hidden)modal.hidden=true;});
  window.mifadDemoBatches=batches;window.mifadRefreshBatchView=function(){buildMetrics();render();};buildMetrics();render();setTab(batchesTab);
})();

/* Finished batch delivery action */
(function () {
  function addDeliveryButtons() {
    document.querySelectorAll('.batch-card').forEach(function (card) {
      const status = card.querySelector('.batch-state');
      if (!status || !status.classList.contains('finished') || card.querySelector('.batch-deliver-button')) return;

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'batch-deliver-button';
      button.innerHTML = '<i class="fa-solid fa-truck" aria-hidden="true"></i> Mark as Delivered';
      button.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();

        const batchId = card.querySelector('.batch-card-title')?.textContent.trim();
        const batch = window.mifadDemoBatches?.find(function (item) { return item.id === batchId; });
        if (!batch) return;

        batch.status = 'Delivered';
        batch.updated = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit'
        }).format(new Date());
        window.mifadRefreshBatchView?.();
      });
      card.append(button);
    });
  }

  const boardObserver = new MutationObserver(addDeliveryButtons);
  boardObserver.observe(document.body, { childList: true, subtree: true });
  addDeliveryButtons();
})();

/* mifad-batch-controls-and-create */
(function(){
  const workspace=document.querySelector('.batch-workspace');
  const head=workspace&&workspace.querySelector('.batch-workspace-head');
  const readonly=workspace&&workspace.querySelector('.batch-readonly');
  const board=workspace&&workspace.querySelector('.batch-board');
  const tableWrap=workspace&&workspace.querySelector('.batch-table-wrap');
  const historyNote=workspace&&workspace.querySelector('.batch-history-note');
  const toolbar=workspace&&workspace.querySelector('.batch-toolbar');
  const viewSwitch=workspace&&workspace.querySelector('.batch-view-switch');
  if(!workspace||!head||!readonly||!board||!tableWrap||!toolbar||workspace.dataset.createBatchReady)return;
  workspace.dataset.createBatchReady='true';
  const style=document.createElement('style');
  style.textContent=".batch-workspace-head{align-items:center}.batch-head-actions{display:flex;align-items:center;gap:8px}.batch-add-button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:36px;padding:0 13px;border:0;border-radius:8px;background:#2f66e8;color:#fff;font:inherit;font-size:10px;font-weight:900;cursor:pointer;box-shadow:0 4px 10px #2f66e82b} .batch-add-button i{font-size:10px}.batch-section-title{margin:14px 18px 8px;color:#223c61;font-size:11px;font-weight:900}.batch-board{display:grid!important}.batch-board[hidden],.batch-table-wrap[hidden],.batch-history-note[hidden]{display:none!important}.batch-workspace .batch-board{border-top:0;padding-top:4px}.batch-workspace .batch-table-wrap{margin-top:0}.batch-create-modal{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:18px;background:rgba(8,23,45,.52)}.batch-create-modal[hidden]{display:none!important}.batch-create-dialog{box-sizing:border-box;width:min(720px,100%);max-height:92vh;overflow:auto;border-radius:16px;background:#fff;box-shadow:0 24px 70px rgba(8,23,45,.3)}.batch-create-head{position:sticky;top:0;z-index:2;display:flex;align-items:flex-start;gap:11px;padding:17px 20px;border-bottom:1px solid #e6edf5;background:#fff}.batch-create-icon{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:11px;background:#2f66e8;color:#fff;font-size:15px}.batch-create-title{flex:1}.batch-create-title h2{margin:1px 0 4px;color:#15243c;font-size:15px}.batch-create-title p{margin:0;color:#73839b;font-size:10px}.batch-create-close{width:30px;height:30px;border:0;border-radius:7px;background:#fff;color:#65758d;font-size:21px;cursor:pointer}.batch-create-body{display:grid;grid-template-columns:1fr 1fr;gap:13px 16px;padding:16px 20px}.batch-create-field{display:grid;gap:6px;min-width:0}.batch-create-field.full{grid-column:1/-1}.batch-create-field>span,.batch-create-label{color:#526784;font-size:9px;font-weight:800}.batch-create-field input,.batch-create-field select,.batch-create-field textarea{box-sizing:border-box;width:100%;min-width:0;height:39px;border:1px solid #d7e1ee;border-radius:7px;background:#fff;padding:0 10px;color:#324a69;font:inherit;font-size:11px;outline:none}.batch-create-field textarea{height:62px;resize:vertical;padding:10px}.batch-create-field input:focus,.batch-create-field select:focus,.batch-create-field textarea:focus{border-color:#3674f5;box-shadow:0 0 0 3px #3674f51c}.batch-create-field input[readonly]{background:#f5f8fc;color:#6b7e98}.batch-create-priority{display:grid;grid-template-columns:repeat(3,1fr);height:39px;border-radius:7px;background:#f0f4f9;padding:3px}.batch-create-priority label{display:grid;place-items:center;border-radius:5px;color:#6f8098;font-size:10px;font-weight:800;cursor:pointer}.batch-create-priority input{position:absolute;opacity:0;pointer-events:none}.batch-create-priority label:has(input:checked){background:#fff;color:#285fc9;box-shadow:0 1px 5px #162d4c1a}.batch-create-error{grid-column:1/-1;min-height:14px;color:#bd304b;font-size:10px}.batch-create-footer{position:sticky;bottom:0;display:flex;justify-content:flex-end;gap:8px;padding:12px 20px;border-top:1px solid #e6edf5;background:#fff}.batch-create-cancel,.batch-create-submit{min-height:36px;padding:0 13px;border-radius:7px;font:inherit;font-size:10px;font-weight:900;cursor:pointer}.batch-create-cancel{border:1px solid #d8e2ef;background:#fff;color:#60738e}.batch-create-submit{border:0;background:#2f66e8;color:#fff}.batch-create-submit:disabled{opacity:.5;cursor:not-allowed}.batch-uid-hint{color:#8291a6;font-size:8px}.batch-create-toast{position:fixed;right:22px;bottom:22px;z-index:125;padding:10px 14px;border-radius:9px;background:#143b72;color:#fff;font-size:10px;font-weight:800;box-shadow:0 8px 24px #10274835}.batch-create-toast[hidden]{display:none!important}@media(max-width:620px){.batch-workspace-head{align-items:flex-start;flex-direction:column}.batch-head-actions{width:100%;justify-content:space-between}.batch-create-body{grid-template-columns:1fr;padding:14px}.batch-create-field.full,.batch-create-error{grid-column:1}.batch-create-head,.batch-create-footer{padding-left:14px;padding-right:14px}.batch-section-title{margin-left:12px}.batch-workspace .batch-board{padding-left:12px;padding-right:12px}}";
  document.head.appendChild(style);
  const headActions=document.createElement('div');headActions.className='batch-head-actions';
  const addButton=document.createElement('button');addButton.type='button';addButton.className='batch-add-button';addButton.innerHTML='<i class="fa-solid fa-plus" aria-hidden="true"></i> Add Batch';
  headActions.append(readonly,addButton);head.append(headActions);
  if(viewSwitch)viewSwitch.remove();
  const boardTitle=document.createElement('h3');boardTitle.className='batch-section-title';boardTitle.textContent='Batch Kanban';
  const tableTitle=document.createElement('h3');tableTitle.className='batch-section-title';tableTitle.textContent='All batches';
  function showBatchLayout(){if(historyNote)historyNote.hidden=true;tableWrap.hidden=false;board.hidden=false;workspace.insertBefore(boardTitle,board);workspace.insertBefore(tableTitle,tableWrap);workspace.insertBefore(tableTitle,tableWrap);workspace.insertBefore(board,tableTitle);workspace.insertBefore(tableWrap,historyNote||null);}
  showBatchLayout();
  const search=workspace.querySelector('.batch-search'),statusFilter=workspace.querySelector('[aria-label="Filter by status"]'),sourceFilter=workspace.querySelector('[aria-label="Filter by source"]');
  [search,statusFilter,sourceFilter].forEach(function(control){if(!control)return;control.addEventListener(control===search?'input':'change',showBatchLayout);});
  const originalRefresh=window.mifadRefreshBatchView;
  window.mifadRefreshBatchView=function(){if(typeof originalRefresh==='function')originalRefresh();showBatchLayout();};
  const modal=document.createElement('div');modal.className='batch-create-modal';modal.hidden=true;
  modal.innerHTML='<section class="batch-create-dialog" role="dialog" aria-modal="true" aria-labelledby="batchCreateTitle"><header class="batch-create-head"><span class="batch-create-icon"><i class="fa-solid fa-layer-group" aria-hidden="true"></i></span><div class="batch-create-title"><h2 id="batchCreateTitle">Create New Batch</h2><p>A unique Batch ID will be generated automatically</p></div><button class="batch-create-close" type="button" aria-label="Close">×</button></header><form><div class="batch-create-body"><label class="batch-create-field"><span>Job Order <b>*</b></span><select name="jobOrder" required></select></label><label class="batch-create-field"><span>Batch UID</span><input name="batchUid" readonly><small class="batch-uid-hint">Generated automatically when you create the batch.</small></label><label class="batch-create-field"><span>Plant / Factory <b>*</b></span><select name="plant" required><option value="MIFAD Biscuit Plant">MIFAD Biscuit Plant</option></select></label><label class="batch-create-field"><span>SKU</span><input name="sku" readonly></label><label class="batch-create-field"><span>Production Line <b>*</b></span><select name="line" required><option value="Room 1 · Mixer 1">Room 1 · Mixer 1</option><option value="Room 2 · Mixer 2">Room 2 · Mixer 2</option></select></label><label class="batch-create-field"><span>Shift <b>*</b></span><select name="shift" required><option value="Morning">Morning</option><option value="Evening">Evening</option><option value="Night">Night</option></select></label><label class="batch-create-field"><span>Planned Quantity (kg) <b>*</b></span><input name="quantity" type="number" min="0.01" step="0.01" placeholder="e.g. 400" required></label><div class="batch-create-field"><span class="batch-create-label">Priority <b>*</b></span><div class="batch-create-priority"><label><input type="radio" name="priority" value="Low">Low</label><label><input type="radio" name="priority" value="Normal" checked>Normal</label><label><input type="radio" name="priority" value="High">High</label></div></div><label class="batch-create-field"><span>Planned Start <b>*</b></span><input name="start" type="datetime-local" required></label><label class="batch-create-field"><span>Planned End <b>*</b></span><input name="end" type="datetime-local" required></label><label class="batch-create-field full"><span>Notes</span><textarea name="notes" placeholder="Optional notes or instructions for this batch"></textarea></label><div class="batch-create-error" role="alert"></div></div><footer class="batch-create-footer"><button type="button" class="batch-create-cancel">Cancel</button><button type="submit" class="batch-create-submit"><i class="fa-solid fa-check" aria-hidden="true"></i> Create Batch</button></footer></form></section>';
  document.body.append(modal);
  const form=modal.querySelector('form'),jobSelect=form.elements.jobOrder,uidInput=form.elements.batchUid,skuInput=form.elements.sku,quantityInput=form.elements.quantity,error=modal.querySelector('.batch-create-error');
  let batchSequence=1;
  function localDateTime(date){const shifted=new Date(date.getTime()-date.getTimezoneOffset()*60000);return shifted.toISOString().slice(0,16);}
  function batchUid(){const now=new Date(),day=String(now.getFullYear()).slice(-2)+String(now.getMonth()+1).padStart(2,'0')+String(now.getDate()).padStart(2,'0');return 'B-MAN-'+day+'-'+String(batchSequence++).padStart(3,'0');}
  function manualOrders(){const rows=Array.from(document.querySelectorAll('#job-orders-page .job-order-row'));const found=rows.filter(function(row){return !!row.querySelector('.jo-source.manual');}).map(function(row){const cell=row.cells[1],idText=row.querySelector('.jo-number')?.firstChild?.textContent||row.cells[0]?.textContent||'';return{id:(idText.match(/JO-[A-Z0-9-]+/)||[])[0]||'',product:cell?.querySelector('b')?.textContent.trim()||'',sku:cell?.querySelector('.jo-sub')?.textContent.trim()||''};}).filter(function(order){return order.id;});if(found.length)return found;return(window.mifadDemoBatches||[]).filter(function(batch){return batch.origin==='Manual';}).map(function(batch){return{id:batch.jo,product:batch.product,sku:batch.sku};});}
  function refreshOrders(){const choices=manualOrders();jobSelect.replaceChildren();choices.forEach(function(order){const option=document.createElement('option');option.value=order.id;option.textContent=order.id+' · '+order.product+' ('+order.sku+')';option.dataset.product=order.product;option.dataset.sku=order.sku;jobSelect.append(option);});const submit=modal.querySelector('.batch-create-submit');submit.disabled=!choices.length;if(!choices.length){const option=document.createElement('option');option.value='';option.textContent='Create a manual Job Order first';jobSelect.append(option);}updateOrderFields();}
  function updateOrderFields(){const selected=jobSelect.selectedOptions[0];skuInput.value=selected?.dataset.sku||'';form.dataset.product=selected?.dataset.product||'';}
  function openModal(){form.reset();refreshOrders();uidInput.value=batchUid();const start=new Date();const end=new Date(start.getTime()+60*60*1000);form.elements.start.value=localDateTime(start);form.elements.end.value=localDateTime(end);error.textContent='';modal.hidden=false;}
  function closeModal(){modal.hidden=true;}
  function toast(message){const note=document.createElement('div');note.className='batch-create-toast';note.textContent=message;document.body.append(note);setTimeout(function(){note.remove();},2600);}
  addButton.addEventListener('click',openModal);jobSelect.addEventListener('change',updateOrderFields);modal.querySelector('.batch-create-close').addEventListener('click',closeModal);modal.querySelector('.batch-create-cancel').addEventListener('click',closeModal);modal.addEventListener('click',function(event){if(event.target===modal)closeModal();});document.addEventListener('keydown',function(event){if(event.key==='Escape'&&!modal.hidden)closeModal();});
  form.addEventListener('submit',function(event){event.preventDefault();const start=new Date(form.elements.start.value),end=new Date(form.elements.end.value);if(end<=start){error.textContent='Planned end must be after planned start.';form.elements.end.focus();return;}const order=jobSelect.selectedOptions[0];if(!order||!order.value){error.textContent='Select a manual Job Order before creating a batch.';return;}const now=new Date(),uid=uidInput.value,quantity=Number(quantityInput.value);const batch={id:uid,jo:order.value,origin:'Manual',product:form.dataset.product||'',sku:skuInput.value,target:quantity,actual:0,status:'Planned',machine:form.elements.line.value,updated:new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit'}).format(now),scans:[],plant:form.elements.plant.value,shift:form.elements.shift.value,priority:form.elements.priority.value,plannedStart:form.elements.start.value,plannedEnd:form.elements.end.value,notes:form.elements.notes.value};window.mifadDemoBatches.push(batch);search.value='';statusFilter.value='all';sourceFilter.value='all';window.mifadRefreshBatchView();closeModal();toast('Batch '+uid+' created.');});
})();

/* mifad-active-alarms-ui */
(function () {
  const flowCard = document.querySelector('.flow-card');
  const statusGrid = flowCard && flowCard.querySelector('.status-grid');
  const stageNav = flowCard && flowCard.querySelector('.stage-nav');
  if (!flowCard || !statusGrid || !stageNav || flowCard.querySelector('.mifad-alarm-panel')) return;

  statusGrid.querySelector('.status-card.alarm')?.remove();

  const style = document.createElement('style');
  style.textContent = `.status-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}
@media(max-width:900px){.status-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:600px){.status-grid{grid-template-columns:1fr!important}}
.mifad-alarm-panel{margin:0 18px 18px;padding:16px 18px;border:1px solid #dfe7f2;border-radius:14px;background:#fff;box-shadow:0 8px 22px rgba(17,39,77,.04)}
.mifad-alarm-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
.mifad-alarm-head h2{margin:0;color:#142747;font-size:15px}
.mifad-alarm-count{display:inline-flex;align-items:center;gap:6px;padding:6px 9px;border-radius:999px;background:#fff1f2;color:#b4233c;font-size:9px;font-weight:900;white-space:nowrap}
.mifad-alarm-row{display:grid;grid-template-columns:9px minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px;border:1px solid #e8edf5;border-radius:10px;background:#fff}
.mifad-alarm-dot{width:8px;height:8px;border-radius:50%;background:#e3465d;box-shadow:0 0 0 4px #fff0f2}
.mifad-alarm-main{min-width:0}
.mifad-alarm-top{display:flex;align-items:center;flex-wrap:wrap;gap:6px;color:#173051;font-size:11px;font-weight:900}
.mifad-alarm-severity{padding:3px 6px;border-radius:5px;background:#fff0f2;color:#c42d49;font-size:8px;font-weight:900}
.mifad-alarm-machine-id{color:#74859c;font-size:9px;font-weight:700}
.mifad-alarm-issue{margin-top:5px;color:#475e7c;font-size:10px}
.mifad-alarm-context{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.mifad-alarm-context span{padding:4px 6px;border:1px solid #e4ebf5;border-radius:6px;color:#60748e;font-size:8px;font-weight:800}
.mifad-alarm-meta{display:flex;align-items:center;gap:10px}
.mifad-alarm-time{color:#72839b;font-size:9px;white-space:nowrap}
.mifad-alarm-view{border:1px solid #d9e5f5;border-radius:7px;background:#f8faff;color:#2862dc;padding:7px 9px;font:inherit;font-size:9px;font-weight:900;cursor:pointer;white-space:nowrap}
.mifad-alarm-empty{padding:18px;text-align:center;border:1px dashed #d7e1ee;border-radius:9px;color:#7c8ca3;font-size:10px}
.mifad-alarm-focus{outline:3px solid #ef5368!important;outline-offset:3px;transition:outline .2s ease}
@media(max-width:650px){.mifad-alarm-panel{margin:0 12px 14px;padding:13px}.mifad-alarm-row{grid-template-columns:8px minmax(0,1fr);align-items:start}.mifad-alarm-meta{grid-column:2;justify-content:space-between}.mifad-alarm-top{font-size:10px}}`;
  document.head.appendChild(style);

  const alarms = [
  { machineId: 'R1_Mix1', location: 'Room 1', machine: 'Mixer 1', severity: 'Critical', issue: 'Motor status signal needs attention during the active batch.', time: '14:22', job: 'JO-ERP-26091', batch: 'B-26091-02', sku: 'BIS-CR-180' },
  { machineId: 'R2_Mix1', location: 'Room 2', machine: 'Mixer 2', severity: 'High', issue: 'Mixer motor stopped while the batch is in production.', time: '14:19', job: 'JO-ERP-26094', batch: 'B-26094-01', sku: 'BIS-TEA-100' },
  { machineId: 'R1_Fill1', location: 'Room 1', machine: 'Filling Machine 1', severity: 'High', issue: 'Filling machine signal is unavailable.', time: '14:17', job: 'JO-ERP-26091', batch: 'B-26091-02', sku: 'BIS-CR-180' },
  { machineId: 'R2_Fill1', location: 'Room 2', machine: 'Filling Machine 2', severity: 'Warning', issue: 'Filling machine has not reported a new state.', time: '14:15', job: 'JO-ERP-26094', batch: 'B-26094-01', sku: 'BIS-TEA-100' },
  { machineId: 'R3_CasingRoll', location: 'Room 3', machine: 'Casing Roll', severity: 'Warning', issue: 'Casing Roll is cleaning; production is paused.', time: '14:13', job: 'JO-MAN-26108', batch: 'B-26108-01', sku: 'BIS-COC-200' },
  { machineId: 'R1_Mix1', location: 'Room 1', machine: 'Mixer 1', severity: 'Warning', issue: 'Discharge gate did not close after the last signal.', time: '14:10', job: 'JO-ERP-26091', batch: 'B-26091-02', sku: 'BIS-CR-180' },
  { machineId: 'R2_Mix1', location: 'Room 2', machine: 'Mixer 2', severity: 'Warning', issue: 'Mixer motor status changed more than once in a short period.', time: '14:08', job: 'JO-ERP-26094', batch: 'B-26094-01', sku: 'BIS-TEA-100' },
  { machineId: 'R1_Fill1', location: 'Room 1', machine: 'Filling Machine 1', severity: 'Info', issue: 'Machine is waiting for the next filling signal.', time: '14:05', job: 'JO-ERP-26091', batch: 'B-26091-02', sku: 'BIS-CR-180' },
  { machineId: 'R2_Fill1', location: 'Room 2', machine: 'Filling Machine 2', severity: 'Info', issue: 'No new packaging state has been received.', time: '14:02', job: 'JO-ERP-26094', batch: 'B-26094-01', sku: 'BIS-TEA-100' },
  { machineId: 'R3_CasingRoll', location: 'Room 3', machine: 'Casing Roll', severity: 'Info', issue: 'Cleaning cycle is still in progress.', time: '13:58', job: 'JO-MAN-26108', batch: 'B-26108-01', sku: 'BIS-COC-200' }
];
const rank = { Critical: 0, High: 1, Warning: 2, Info: 3 };
  alarms.sort((a, b) => (rank[a.severity] - rank[b.severity]) || b.time.localeCompare(a.time));

  const layoutStyle = document.createElement('style');
layoutStyle.textContent = `
.flow-overview{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:12px!important}
.mifad-overview-summary{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(390px,.95fr);gap:14px;align-items:stretch}
.mifad-overview-summary .status-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important;align-content:start;margin:0}
.mifad-overview-summary .mifad-alarm-panel{min-width:0;margin:0;padding:12px}
.mifad-alarm-list{max-height:390px;overflow-y:auto;overscroll-behavior:contain;padding-right:4px}
.mifad-alarm-row{padding:9px 10px;gap:8px}
@media(max-width:1200px){.mifad-overview-summary{grid-template-columns:minmax(0,1fr)}.mifad-overview-summary .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}.mifad-alarm-list{max-height:300px}}
@media(max-width:650px){.mifad-overview-summary .status-grid{grid-template-columns:minmax(0,1fr)!important}.mifad-overview-summary .mifad-alarm-panel{padding:10px}.mifad-alarm-list{max-height:240px}}
`;
document.head.appendChild(layoutStyle);
  const alarmSquareStyle = document.createElement('style');
  alarmSquareStyle.textContent = `
    .mifad-overview-summary{grid-template-columns:minmax(0,1fr) minmax(320px,360px);gap:14px}
    .mifad-overview-summary .mifad-alarm-panel{box-sizing:border-box;display:flex;flex-direction:column;width:min(100%,360px);aspect-ratio:1/1;min-width:0;margin:0;padding:12px;justify-self:end;overflow:hidden}
    .mifad-alarm-list{display:flex;flex:1;min-height:0;max-height:none;flex-direction:column;gap:6px;overflow-y:auto;overscroll-behavior:contain;padding-right:4px}
    .mifad-alarm-row{padding:7px 8px;gap:7px}
    @media(max-width:1200px){.mifad-overview-summary{grid-template-columns:minmax(0,1fr)}.mifad-overview-summary .mifad-alarm-panel{width:min(100%,360px);justify-self:end}.mifad-alarm-list{max-height:none}}
    @media(max-width:650px){.mifad-overview-summary .mifad-alarm-panel{padding:10px}.mifad-alarm-list{max-height:none}}
  `;
    const compactAlarmStyle = document.createElement('style');
  compactAlarmStyle.textContent = `
    .mifad-overview-summary{grid-template-columns:minmax(0,1fr) minmax(320px,360px);gap:14px}
    .mifad-overview-summary .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr));align-content:stretch;height:100%;gap:12px}
    .mifad-overview-summary .status-grid .status-card{box-sizing:border-box;min-height:0;height:100%;padding:16px}
    .mifad-overview-summary .status-grid .status-card strong{font-size:24px}
    .mifad-overview-summary .mifad-alarm-panel{box-sizing:border-box;display:flex;flex-direction:column;width:min(100%,360px);aspect-ratio:1/1;min-width:0;margin:0;padding:12px;justify-self:end;overflow:hidden}
    .mifad-alarm-list{display:flex;flex:1;min-height:0;max-height:none;flex-direction:column;gap:6px;overflow-y:auto;overscroll-behavior:contain;padding-right:4px}
    .mifad-alarm-row{display:grid;grid-template-columns:8px minmax(0,1fr) auto;align-items:center;gap:4px 7px;padding:7px 8px}
    .mifad-alarm-main{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:3px 7px;min-width:0}
    .mifad-alarm-top{grid-column:1/-1;display:flex;flex-wrap:nowrap;align-items:center;gap:5px;min-width:0;overflow:hidden;white-space:nowrap;font-size:10px}
    .mifad-alarm-top strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .mifad-alarm-machine-id,.mifad-alarm-severity{flex:none}
    .mifad-alarm-severity{padding:2px 5px}
    .mifad-alarm-issue{grid-column:1;min-width:0;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:9px}
    .mifad-alarm-context{grid-column:2;display:flex;flex-wrap:nowrap;gap:3px;min-width:0;overflow:hidden;margin:0;white-space:nowrap}
    .mifad-alarm-context span{padding:2px 4px;font-size:7px;white-space:nowrap}
    .mifad-alarm-meta{display:flex;align-items:center;gap:6px}
    .mifad-alarm-time{font-size:8px}
    .mifad-alarm-view{padding:5px 6px;font-size:8px}
    @media(max-width:1200px){.mifad-overview-summary{grid-template-columns:minmax(0,1fr)}.mifad-overview-summary .status-grid{height:auto;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:auto}.mifad-overview-summary .status-grid .status-card{height:auto;min-height:100px}.mifad-overview-summary .mifad-alarm-panel{justify-self:end}}
    @media(max-width:650px){.mifad-overview-summary .status-grid{grid-template-columns:1fr!important;grid-template-rows:auto}.mifad-overview-summary .status-grid .status-card{min-height:80px}.mifad-overview-summary .mifad-alarm-panel{width:min(100%,360px);justify-self:center;padding:10px}.mifad-alarm-row{grid-template-columns:8px minmax(0,1fr)}.mifad-alarm-meta{grid-column:2;justify-content:flex-end}.mifad-alarm-main{grid-template-columns:minmax(0,1fr)}.mifad-alarm-top,.mifad-alarm-issue,.mifad-alarm-context{grid-column:1}.mifad-alarm-top{flex-wrap:wrap}.mifad-alarm-context{flex-wrap:wrap;white-space:normal}.mifad-alarm-context span{font-size:7px}}
  `;
  document.head.appendChild(compactAlarmStyle);
    const compactSummaryStyle = document.createElement('style');
  compactSummaryStyle.textContent = `
    .mifad-overview-summary{grid-template-columns:minmax(0,1fr) 360px;gap:14px;align-items:start}
    .mifad-overview-summary .status-grid{box-sizing:border-box;display:grid;grid-template-columns:none!important;grid-template-rows:none;grid-auto-flow:column;grid-auto-columns:calc((100% - 24px)/2.5);align-content:stretch;align-items:stretch;gap:12px;width:100%;height:220px;min-width:0;overflow-x:auto;overflow-y:hidden;padding:0 2px 8px;scroll-snap-type:x mandatory;scrollbar-width:thin}
    .mifad-overview-summary .status-grid::-webkit-scrollbar{height:5px}
    .mifad-overview-summary .status-grid::-webkit-scrollbar-thumb{border-radius:9px;background:#c6d4e6}
    .mifad-overview-summary .status-grid .status-card{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto auto;align-content:center;align-self:center;gap:8px 12px;width:100%;height:200px!important;min-width:0;min-height:0;padding:16px;scroll-snap-align:start}
    .mifad-overview-summary .status-grid .status-top{grid-column:1/-1;grid-row:1}
    .mifad-overview-summary .status-grid .status-value{grid-column:1;grid-row:2;font-size:30px}
    .mifad-overview-summary .status-grid .status-share{grid-column:2;grid-row:2;align-self:center;text-align:right}
    .mifad-overview-summary .status-grid .status-track{grid-column:1/-1;grid-row:3}
    .mifad-overview-summary .mifad-alarm-panel{box-sizing:border-box;display:flex;flex-direction:column;width:360px;height:220px;aspect-ratio:auto;min-width:0;margin:0;padding:12px;justify-self:end;overflow:hidden}
    .mifad-alarm-head{flex:none;margin-bottom:8px}
    .mifad-alarm-list{display:flex;flex:1;min-height:0;max-height:150px;flex-direction:column;gap:5px;overflow-y:auto;overscroll-behavior:contain;padding-right:4px}
    .mifad-alarm-row{flex:none}
    @media(max-width:1200px){.mifad-overview-summary{grid-template-columns:minmax(0,1fr)}.mifad-overview-summary .mifad-alarm-panel{justify-self:end}}
    @media(max-width:650px){.mifad-overview-summary .status-grid{grid-auto-columns:minmax(220px,80%);height:170px}.mifad-overview-summary .status-grid .status-card{height:150px!important;padding:12px}.mifad-overview-summary .mifad-alarm-panel{width:min(100%,360px);justify-self:center}.mifad-alarm-list{max-height:150px}}
  `;
  document.head.appendChild(compactSummaryStyle);
    const fixedKpiStyle = document.createElement('style');
  fixedKpiStyle.textContent = ".mifad-overview-summary{grid-template-columns:minmax(0,1fr) 360px;gap:14px;align-items:start}.mifad-overview-summary .status-grid{box-sizing:border-box;display:grid;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr));grid-auto-flow:row;grid-auto-columns:auto;align-content:stretch;align-items:stretch;gap:10px;width:100%;height:220px;min-width:0;overflow:visible;padding:0}.mifad-overview-summary .status-grid::-webkit-scrollbar{display:none}.mifad-overview-summary .status-grid .status-card{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto auto;align-content:center;gap:5px 12px;width:100%;height:100%!important;min-width:0;min-height:0;padding:12px 14px;scroll-snap-align:none}.mifad-overview-summary .status-grid .status-top{grid-column:1/-1;grid-row:1}.mifad-overview-summary .status-grid .status-value{grid-column:1;grid-row:2;font-size:27px}.mifad-overview-summary .status-grid .status-share{grid-column:2;grid-row:2;align-self:center;text-align:right}.mifad-overview-summary .status-grid .status-track{grid-column:1/-1;grid-row:3}@media(max-width:1200px){.mifad-overview-summary{grid-template-columns:minmax(0,1fr)}.mifad-overview-summary .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr));height:220px;overflow:visible}.mifad-overview-summary .mifad-alarm-panel{justify-self:end}}@media(max-width:650px){.mifad-overview-summary .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr));height:220px}.mifad-overview-summary .status-grid .status-card{padding:10px}.mifad-overview-summary .status-grid .status-share{font-size:8px}.mifad-overview-summary .mifad-alarm-panel{width:min(100%,360px);justify-self:center}}";
  document.head.appendChild(fixedKpiStyle);







const panel = document.createElement('section');
  panel.className = 'mifad-alarm-panel';
  panel.setAttribute('aria-labelledby', 'mifadAlarmTitle');
  const head = document.createElement('div');
  head.className = 'mifad-alarm-head';
  const title = document.createElement('h2');
  title.id = 'mifadAlarmTitle';
  title.textContent = 'Active Alarms';
  const count = document.createElement('span');
  count.className = 'mifad-alarm-count';
  count.textContent = alarms.length + ' active';
  head.append(title, count);
  panel.append(head);
  const list = document.createElement('div');
  list.className = 'mifad-alarm-list';
  panel.append(list);

  if (!alarms.length) {
    const empty = document.createElement('div');
    empty.className = 'mifad-alarm-empty';
    empty.textContent = 'No active alarms';
    list.append(empty);
  }

  alarms.forEach(function (alarm) {
    const row = document.createElement('article');
    row.className = 'mifad-alarm-row';
    const dot = document.createElement('span');
    dot.className = 'mifad-alarm-dot';
    dot.setAttribute('aria-hidden', 'true');
    const main = document.createElement('div');
    main.className = 'mifad-alarm-main';
    const top = document.createElement('div');
    top.className = 'mifad-alarm-top';
    const place = document.createElement('strong');
    place.textContent = alarm.location + ' · ' + alarm.machine;
    const id = document.createElement('span');
    id.className = 'mifad-alarm-machine-id';
    id.textContent = alarm.machineId;
    const severity = document.createElement('span');
    severity.className = 'mifad-alarm-severity';
    severity.textContent = alarm.severity;
    top.append(place, id, severity);
    const issue = document.createElement('div');
    issue.className = 'mifad-alarm-issue';
    issue.textContent = alarm.issue;
    const context = document.createElement('div');
    context.className = 'mifad-alarm-context';
    [['JO', alarm.job], ['Batch', alarm.batch], ['SKU', alarm.sku]].forEach(function (item) {
      const chip = document.createElement('span');
      const shortValue = item[0] === 'JO' ? 'JO ' + item[1].replace(/^JO-(?:ERP|MAN)-/, '') : item[1];
      chip.textContent = shortValue;
      chip.title = item[0] + ' · ' + item[1];
      context.append(chip);
    });
    main.append(top, issue, context);
    const meta = document.createElement('div');
    meta.className = 'mifad-alarm-meta';
    const time = document.createElement('time');
    time.className = 'mifad-alarm-time';
    time.textContent = alarm.time;
    const view = document.createElement('button');
    view.type = 'button';
    view.className = 'mifad-alarm-view';
    view.textContent = 'View machine';
    view.addEventListener('click', function () {
      document.querySelector('.stage-button[data-stage="production"]')?.click();
      setTimeout(function () {
        const cards = Array.from(document.querySelectorAll('#zoneContent .machine-card'));
        const card = cards.find(function (item) {
          return (item.querySelector('.machine-id')?.textContent || '').replace(/\s/g, '') === alarm.machineId;
        });
        const target = card || document.getElementById('stagePanel');
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (card) {
          card.classList.add('mifad-alarm-focus');
          setTimeout(function () { card.classList.remove('mifad-alarm-focus'); }, 2200);
        }
      }, 120);
    });
    meta.append(time, view);
    row.append(dot, main, meta);
    list.append(row);
  });

  const overview = flowCard.querySelector('.flow-overview');
const summary = document.createElement('div');
summary.className = 'mifad-overview-summary';
summary.append(statusGrid, panel);
overview.append(summary);
})();
