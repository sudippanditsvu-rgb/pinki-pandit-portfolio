export function createEngineeringUI(options) {
    const explorer = options.explorer;
    const onLabelsVisibilityChange = options.onLabelsVisibilityChange;
    const toggleButton = document.getElementById("explodedToggle");
    const toggleLabel = toggleButton &&
        toggleButton.querySelector(".exploded-toggle-label");
    const resetButton = document.getElementById("resetMotorView");
    const infoPanel = document.getElementById("componentInfoPanel");
    const infoTitle = document.getElementById("componentInfoTitle");
    const infoDescription = document.getElementById("componentInfoDescription");
    const infoTechnical = document.getElementById("componentInfoTechnical");
    const closeInfoButton = document.getElementById("closeComponentInfo");

    if (
        !explorer ||
        typeof onLabelsVisibilityChange !== "function" ||
        !toggleButton ||
        !toggleLabel ||
        !resetButton ||
        !infoPanel ||
        !infoTitle ||
        !infoDescription ||
        !infoTechnical ||
        !closeInfoButton
    ) {
        throw new Error("Engineering Lab UI is missing required controls.");
    }

    function updateViewControls(isExploded) {
        toggleButton.setAttribute("aria-pressed", String(isExploded));
        toggleButton.setAttribute(
            "aria-label",
            isExploded ? "Close exploded view" : "Explore motor components"
        );
        toggleLabel.textContent = isExploded
            ? "Close Exploded View"
            : "Explore Motor Components";
        resetButton.hidden = !isExploded;
    }

    function closeInfoPanel() {
        infoPanel.hidden = true;
    }

    function showComponentInfo(info) {
        if (!info) {
            closeInfoPanel();
            return;
        }

        infoTitle.textContent = info.title;
        infoDescription.textContent = info.description;
        infoTechnical.textContent = info.technical;
        infoPanel.hidden = false;
    }

    function handleToggle() {
        const isExploded = explorer.toggle();
        updateViewControls(isExploded);
        onLabelsVisibilityChange(isExploded);
    }

    function handleReset() {
        explorer.reset();
        updateViewControls(false);
        onLabelsVisibilityChange(false);
        closeInfoPanel();
    }

    toggleButton.addEventListener("click", handleToggle);
    resetButton.addEventListener("click", handleReset);
    closeInfoButton.addEventListener("click", closeInfoPanel);

    updateViewControls(explorer.isExploded);

    return {
        showComponentInfo: showComponentInfo,
        dispose: function () {
            toggleButton.removeEventListener("click", handleToggle);
            resetButton.removeEventListener("click", handleReset);
            closeInfoButton.removeEventListener("click", closeInfoPanel);
        }
    };
}
