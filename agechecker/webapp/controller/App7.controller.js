sap.ui.define([
    "sap/ui/core/mvc/Controller",     // Base controller class
    "sap/ui/model/json/JSONModel",    // JSON model for storing data
    "sap/m/MessageToast"              // For showing popup messages
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    // Create controller named App7
    return Controller.extend("demo.agechecker.agechecker.controller.App7", {

        // Runs automatically when the view is initialized
        onInit: function () {

            // ✅ Create JSON model with dropdown data
            var oModel = new JSONModel({

                // Default selected item (key = "2")
                selectedKey: "2",

                // Dynamic list of dropdown items
                dropdownItems: [
                    { key: "1", text: "Option 1" },
                    { key: "2", text: "Option 2" },
                    { key: "3", text: "Option 3" }
                ]
            });

            // ✅ Attach model to the view
            this.getView().setModel(oModel);
        },

        // ✅ Triggered when user changes dropdown selection
        onSelectionChange: function (oEvent) {

            // Get selected key from dropdown
            var sSelectedKey = oEvent.getSource().getSelectedKey();

            // Get selected item's text
            var sSelectedText = oEvent.getParameter("selectedItem").getText();

            // Show selected value in popup message
            MessageToast.show(
                "Selected: " + sSelectedText + " (" + sSelectedKey + ")"
            );
        }
    });
});