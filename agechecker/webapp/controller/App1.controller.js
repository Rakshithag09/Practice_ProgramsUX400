sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {

    "use strict";

    // "Controller.extend()" creates a new controller class.
    // A controller is used to handle user actions and application logic.
    return Controller.extend("demo.agechecker.agechecker.controller.App1", {

        // onInit() runs automatically when the page/view loads.
        onInit: function () {

            // "var" is used to declare a variable.

            // oData = object containing application data.
            // "o" prefix means Object (SAPUI5 naming convention).
            var oData = {

                // buttonText property stores the text for the button.
                buttonText: "Click Me"
            };

            // "new JSONModel()" creates a model object.
            // JSONModel stores data in JSON format.
            var oModel = new JSONModel(oData);

            // "this" refers to the current controller object.

            // this.getView()
            // gets the current UI view connected to this controller.
            this.getView()

                // setModel() attaches the model to the view.
                // After attaching, the UI controls can use the data.
                .setModel(oModel);
        },

        // Function triggered when the button is pressed.
        onButtonPress: function () {

            // Get the model from the current view.
            var oModel = this.getView().getModel();

            // getProperty() reads data from the model.
            // "/buttonText" means:
            // Go to root (/) and read buttonText property.
            var sCurrentText = oModel.getProperty("/buttonText");

            // if condition checks whether the text equals "Click Me"
            if (sCurrentText === "Click Me") {

                // setProperty() updates model data.
                // Here it changes buttonText value.
                oModel.setProperty("/buttonText", "Clicked!");

            } else {

                // If already "Clicked!",
                // change it back to "Click Me"
                oModel.setProperty("/buttonText", "Click Me");
            }

            // MessageToast.show()
            // displays a temporary popup message to the user.
            MessageToast.show("Button pressed");
        }
    });
});