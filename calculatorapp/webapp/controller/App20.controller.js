sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/ValueState"
], function (Controller, MessageToast, JSONModel, ValueState) {
    "use strict";

    return Controller.extend("demo.calculator.calculatorapp.controller.App20", {

        onInit: function () {
            var oModel = new JSONModel({
                name: ""
            });
            this.getView().setModel(oModel);
        },

        // ✅ Common Live Change Handler
        onLiveChange: function (oEvent) {

            var sValue = oEvent.getParameter("value") || "";
            var oInput = oEvent.getSource(); // dynamic input field
            var sId = oInput.getId();

            // ✅ Name validation (not empty)
            if (sId.includes("nameInput")) {
                if (!sValue.trim()) {
                    oInput.setValueState(ValueState.Error);
                    oInput.setValueStateText("Name is required");
                } else {
                    oInput.setValueState(ValueState.Success);
                    oInput.setValueStateText("Valid name");
                }
            }

            // ✅ Number validation (digits only)
            else if (sId.includes("numberInput")) {
                var bValid = /^\d*$/.test(sValue);

                if (!sValue) {
                    oInput.setValueState(ValueState.None);
                    oInput.setValueStateText("");
                } else if (bValid) {
                    oInput.setValueState(ValueState.Success);
                    oInput.setValueStateText("Valid number");
                } else {
                    oInput.setValueState(ValueState.Error);
                    oInput.setValueStateText("Only numbers allowed");
                }
            }

            // ✅ Email validation
            else if (sId.includes("emailInput")) {
                var bEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sValue);

                if (!sValue.trim()) {
                    oInput.setValueState(ValueState.None);
                    oInput.setValueStateText("");
                } else if (bEmailValid) {
                    oInput.setValueState(ValueState.Success);
                    oInput.setValueStateText("Valid email");
                } else {
                    oInput.setValueState(ValueState.Error);
                    oInput.setValueStateText("Enter email like abc@xyz.com");
                }
            }
        },

        // ✅ Dropdown selection change
        onSelectionChange: function (oEvent) {
            var oSelectedItem = oEvent.getParameter("selectedItem");

            if (oSelectedItem) {
                var sText = oSelectedItem.getText();
                MessageToast.show("Selected: " + sText);
            }
        }

    });
});