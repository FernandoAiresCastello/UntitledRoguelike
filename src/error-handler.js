(function() {
	let hasError = false;

	function showError() {
		hasError = true;
		const popup = document.getElementById("errorPopup");
		if (popup)
			popup.hidden = false;
	}

	window.addEventListener("error", showError, true);
	window.addEventListener("unhandledrejection", showError);

	document.addEventListener("DOMContentLoaded", function() {
		if (hasError)
			showError();
	});
})();
