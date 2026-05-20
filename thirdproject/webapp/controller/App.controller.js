sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
],function(Controller, MessageToast){
    "use strict";
    return Controller.extend(
      "demo.third.thirdproject.controller.App",
    {
      onDisplay: function() {
        //Read values
        var sName= 
            this.byId("empName").getValue();
        var sId=
            this.byId("empId").getValue();

        var sAddress=
            this.byId("empAddress").getValue();
        //Validation
        if (!sName || !sId || !sAddress){
            MessageToast.show(
              "Please enter all details"
            );

            return;
        } 
        //Create message
        var sOutput =
              "Employee Name : "+sName+
              " | Employee ID: " + sId + "| Address" + sAddress;           
        
        //Display output
        this.byId("resultText")
          .setText(sOutput);

        //toast message
        MessageToast.show(
          " Data Display Successfully"
        );
        }
    });
  })