import { LightningElement, api, track } from 'lwc';

export default class Task3_3 extends LightningElement {
    @api name;
    @track isSelected = false;

    get buttonLabel() {
        return this.isSelected ? 'Deselect' : 'Select';
    }

    get buttonVariant() {
        return this.isSelected ? 'destructive' : 'brand';
    }

    handleToggle() {
        this.isSelected = !this.isSelected;

        // Dispatch event to parent
        const selectEvent = new CustomEvent('selectchild', {
            detail: { isSelected: this.isSelected },
            bubbles: true,
            composed: true
        });
        this.dispatchEvent(selectEvent);
    }

    @api
    resetChild() {
        this.isSelected = false;
    }
}