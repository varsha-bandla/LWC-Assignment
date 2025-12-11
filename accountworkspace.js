import { LightningElement, api, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { getRecord } from 'lightning/uiRecordApi';
import { getRelatedListRecords } from 'lightning/uiRelatedListApi';


import NAME_FIELD from '@salesforce/schema/Account.Name';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
import REVENUE_FIELD from '@salesforce/schema/Account.AnnualRevenue';

export default class AccountWorkspace extends LightningElement {

    @api recordId;

    showDetails = true;

   
    get toggleLabel() {
        return this.showDetails ? "Hide Details" : "Show Details";
    }

    toggleDetails() {
        this.showDetails = !this.showDetails;
    }

  
    accountName;
    annualRevenue;
    industry;

    @wire(getRecord, {
        recordId: '$recordId',
        fields: [NAME_FIELD, INDUSTRY_FIELD, REVENUE_FIELD]
    })
    wiredAccount({ data }) {
        if (data) {
            this.accountName = data.fields.Name.value;
            this.industry = data.fields.Industry.value;
            this.annualRevenue = data.fields.AnnualRevenue.value;
        }
    }

    get formattedRevenue() {
        return ₹ ${this.annualRevenue} / year;
    }


    handleSuccess() {
        this.dispatchEvent(
            new ShowToastEvent({
                title: "Success",
                message: "Account updated successfully!",
                variant: "success"
            })
        );
    }

  
    quickFormFields = ["Name", "Industry", "Phone"];


    contacts = [];

    @wire(getRelatedListRecords, {
        parentRecordId: '$recordId',
        relatedListId: 'Contacts',
        fields: ['Contact.Name', 'Contact.Title', 'Contact.Email']
    })
    wiredContacts({ data }) {
        if (data) {
            this.contacts = data.records;
        }
    }
}
