import { LightningElement, track } from 'lwc';
import createOrUpdateAccount from '@salesforce/apex/AccountController.createOrUpdateAccount';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class AccountForm extends LightningElement {
  @track accountName = '';
  @track accountNumber = '';
  @track billingAddress = '';
  @track description = '';
  @track nameError = '';
  @track numberError = '';

  handleChange(event) {
    const field = event.target.dataset.field;
    this[field] = event.target.value;
  }

  validateFields() {
    let isValid = true;
    this.nameError = '';
    this.numberError = '';

    if (this.accountName.length < 4 || this.accountName.length > 15) {
      this.nameError = 'Name must be between 4 and 15 characters.';
      isValid = false;
    }

    if (this.accountNumber && this.accountNumber.length > 5) {
      this.numberError = 'Account Number cannot exceed 5 digits.';
      isValid = false;
    }

    return isValid;
  }

  handleSubmit() {
    if (!this.validateFields()) {
      return;
    }

    createOrUpdateAccount({
      accName: this.accountName,
      accNumber: this.accountNumber,
      billingAddr: this.billingAddress,
      desc: this.description
    })
      .then(result => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: 'Success',
            message: 'Account saved successfully!',
            variant: 'success'
          })
        );
        console.log('Account Id:', result);
      })
      .catch(error => {
        console.error('Error:', error);
        this.dispatchEvent(
          new ShowToastEvent({
            title: 'Error saving Account',
            message: error.body.message,
            variant: 'error'
          })
        );
      });
  }
}