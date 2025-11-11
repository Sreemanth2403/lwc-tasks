import { LightningElement, track } from 'lwc';

export default class Task3_1 extends LightningElement {
    @track selectedCount = 0;

    handleChildSelection(event) {
        this.selectedCount = event.detail.count;
    }

    handleResetAll() {
        this.selectedCount = 0;

        // Reset all children via parent
        const parentComponent = this.template.querySelector('c-task3_2');
        if (parentComponent) {
            parentComponent.resetAllChildren();
        }
    }
}