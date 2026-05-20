sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("demo.agechecker.agechecker.controller.App2", {
        onInputChange: function (oEvent) {
            var sValue = oEvent.getParameter("value");
            var bEnable = sValue.trim().length > 0;
//trim() → Removes whitespace from both the start and end of the string (spaces, tabs, newlines, etc.).
//.length → Returns the number of characters in the trimmed string.

            this.byId("submitButton").setEnabled(bEnable);
        }, 

        onSubmit: function () {
            MessageToast.show("Button clicked");
        }
    });
});