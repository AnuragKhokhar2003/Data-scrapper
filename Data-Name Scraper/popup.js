document.getElementById("exportBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: extractDataNames
  });

  const dataNames = results[0].result;

  if (!dataNames.length) {
    alert("No data-name attributes found!");
    return;
  }

  generateExcel(dataNames);
});


function extractDataNames() {
  const labels = document.querySelectorAll("label");
  const names = [];

  labels.forEach(label => {
    const parent = label.parentElement;

    if (parent && parent.tagName === "DIV" && parent.hasAttribute("data-name")) {
      const name = parent.getAttribute("data-name");
      if (name) names.push(name);
    }
  });

  return names;
}

function generateExcel(headers) {
  const worksheet = XLSX.utils.aoa_to_sheet([headers]);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Data");

  XLSX.writeFile(workbook, "data-names.xlsx");
}