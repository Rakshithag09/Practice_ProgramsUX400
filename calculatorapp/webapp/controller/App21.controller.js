sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, JSONModel, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("demo.calculator.calculatorapp.controller.App21", {

        onInit: function () {
            var oData = {
                name: "",
                password: "",
                inputType: "Password"
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        
        onTogglePassword: function () {
            var oModel = this.getView().getModel();
            var sType = oModel.getProperty("/inputType");

            oModel.setProperty("/inputType",
                sType === "Password" ? "Text" : "Password"
            );
        },

        
        onLoginPress: function () {
            var oModel = this.getView().getModel();
            var sName = oModel.getProperty("/name");
            var sPassword = oModel.getProperty("/password");

            if (!sName || !sPassword) {
                MessageBox.error("Please enter both Username and Password");
                return;
            }

            
            if (sName === "admin" && sPassword === "1234") {
                MessageToast.show("Login Successful!");
            } else {
                MessageBox.error("Invalid Username or Password");
            }
        },

        onCancelPress: function () {
            var oModel = this.getView().getModel();
            oModel.setProperty("/name", "");
            oModel.setProperty("/password", "");
            MessageToast.show("Login Cancelled");
        }
        
        

    });
});