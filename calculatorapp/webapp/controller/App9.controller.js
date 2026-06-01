sap.ui.define([
    "sap/ui/core/mvc/Controller",      // Import base controller
    "sap/ui/model/json/JSONModel",     // Import JSON model for data handling
    "sap/ui/core/ValueState"           // Import ValueState for validation states
], function (Controller, JSONModel, ValueState) {
    "use strict";

    // Create controller
    return Controller.extend("demo.calculator.calculatorapp.controller.App9", {

        // Runs when the view is initialized
        onInit: function () {

            // Create model with email property
            var oModel = new JSONModel({
                email: ""   // Stores user input
            });

            // Attach model to view
            this.getView().setModel(oModel);
        },

        // Triggered whenever user types in input field
        onLiveChange: function (oEvent) {

            // Get input value and remove spaces
            var sValue = (oEvent.getParameter("value") || "").trim();

            // Get input control using ID
            var oInput = this.byId("emailInput");

            // Email validation using regex
            var bValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sValue);

            // If input is empty
            if (!sValue) {
                oInput.setValueState(ValueState.None);      // No validation state
                oInput.setValueStateText("");               // No message

            // If email is valid
            } else if (bValid) {
                oInput.setValueState(ValueState.Success);   // Green state
                oInput.setValueStateText("Valid email");    // Success message

            // If email is invalid
            } else {
                oInput.setValueState(ValueState.Error);     // Red state
                oInput.setValueStateText("Enter email like abc@xyz.com"); // Error message
            }
        }

    });
});