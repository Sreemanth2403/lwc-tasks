import { LightningElement, track, api } from 'lwc';

export default class Task3_2 extends LightningElement {
    @track selectedCount = 0;

    handleChildSelect(event) {
        const isSelected = event.detail.isSelected;

        if (isSelected) {
            this.selectedCount++;
        } else {
            this.selectedCount--;
        }

        // Bubble event to Grandparent
        const selectionEvent = new CustomEvent('childselection', {
            detail: { count: this.selectedCount },
            bubbles: true,
            composed: true
        });
        this.dispatchEvent(selectionEvent);
    }

    @api
    resetAllChildren() {
        this.selectedCount = 0;

        const children = this.template.querySelectorAll('c-task3_3');
        children.forEach(child => {
            child.resetChild();
        });

        // Also inform grandparent
        const resetEvent = new CustomEvent('childselection', {
            detail: { count: 0 },
            bubbles: true,
            composed: true
        });
        this.dispatchEvent(resetEvent);
    }
}