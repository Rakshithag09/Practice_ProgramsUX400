sap.ui.define([
    "sap/ui/core/mvc/Controller",   // Import base controller
    "sap/m/MessageToast"            // Import popup message utility
], function (Controller, MessageToast) {
    "use strict";

    // Create controller named App6
    return Controller.extend("demo.agechecker.agechecker.controller.App6", {

        // This function runs when user changes dropdown selection
        onSelectionChange: function (oEvent) {

            // Get the selected item from the dropdown
            var oSelectedItem = oEvent.getParameter("selectedItem");

            // Get the display text of selected option
            var sText = oSelectedItem.getText();

            // Show selected value in a popup message
            MessageToast.show("Selected: " + sText);
        }

    });
});