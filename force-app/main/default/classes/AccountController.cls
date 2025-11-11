public class AccountController {

    @AuraEnabled
    public static Id createOrUpdateAccount(String accName, String accNumber, String billingAddr, String accdescription) {
        Account acc;

        // Query to check if an Account already exists
        List<Account> existingList = [SELECT Id FROM Account WHERE Name = :accName LIMIT 1];

        if (!existingList.isEmpty()) {
            // Update existing record
            acc = existingList[0];
            acc.AccountNumber = accNumber;
            acc.BillingStreet = billingAddr;
            acc.Description = accdescription;
        } else {
            // Create new record
            acc = new Account(
                Name = accName,
                AccountNumber = accNumber,
                BillingStreet = billingAddr,
                Description = accdescription
            );
        }

        upsert acc;
        return acc.Id;
    }
}