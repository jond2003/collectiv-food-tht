## How to run
WINDOWS - Run the run_WINDOWS.bat file

MAC/LINUX - Run the run_MAC_LINUX.sh file

If they do not run, you may need to install Node.js

If you'd like to manually run the application:

cd into frontend -> npm install -g @angular/cli -> ng serve --open

then cd into backend -> npm i -> npm run build -> npm run start

## Assumptions
- Any products in orders.json that aren't in products.json are invalid products.
- The unit price of each product can be derived from any order's itemTotal / quantity.
- SKU is case-sensitive since it is a unique identifier
- The address does not need to map to a real address but the fields should not be empty.
- The order id can increment from the last added order.
- orders.json is sorted by the id.
- Orders can only be amended through the api and not by manually updating the files in which they are stored.
- deliveryDate can be in the past, present or future

## Design decisions and tradeoffs
- I've used express as it's a lightweight backend and has all the necessary tools to complete the task.
- I've stored orders and products as JSON since that is how the data was given and this would allow me to develop the api quicker without needing to think about database design or compatibility issues when running the code on other devices. This meant that assigning an id to each new order assumes that the orders are sorted by their id so it would prove to be a problem if orders can be edited or deleted, or if they are no longer sorted since the server would need to restart to be able to reflect those changes.
- I am using Angular as I am familiar with the framework and I can use tailwind out-the-box which makes designing components much quicker.
- I have decided to use typescript so that the orders and products can be modelled and the fields can be easily seen throughout development across the entire program.
- I've separated each validation so that each check is in a single function returning true if the data is valid, and false if it is not. The validation function runs these validations until one fails and immediately returns the reason to reject the order. This reason is then passed to the frontend to hint to the user why their order was rejected.

#### Validations:
- check if order id is unique - could cause buggy order searches by id
- check if delivery date is in correct format and an actual date (e.g. not 31/02/2026) - could cause buggy order searches by date
- check if all address fields are filled out - could cause delivery issues
- check that at least one item has been ordered - can't deliver nothing to someone
- check if sku and name (as a secondary identifier) match an existing product - sku could point to the wrong product due to human error, but user probably wanted to order the product by its name. Also rejects orders for items that don't exist
- check that the monetary values are rounded to 2dp - javascript rounding errors could affect large orders
- check that the itemTotal and order total has been counted properly - could mean that customers are charged the wrong amount

## Improvements
Given more time I would switch out using local JSON files for a NoSQL database such as mongoDB so that orders and products can be queried in a more transactional and structured way, avoiding differences in truth when multiple users are accessing the same files at the same time.

Validating the address by simply checking that the fields are not empty would not be enough in a real scenario, so I would hit an API to check that the address given maps to a real deliverable address.

On the frontend, I would more clearly show the user the fields which caused the order to be rejected, and also change the validation method on the backend to return all the errors so as to not cause too many bad requests, assuming that the user is likely to fix all of the order errors first try.

## Additional Features
### Product stock availability validation
for each order item in order, reject if quantity requested > product.quantity

### Product stock expiry dates
to determine whether stock is in date for each order, estimate the date that the order will be delivered by and set a suitable minimum amount of time between this date and the expiry date
then, for each order item, determine the quantity of suitable stock by accumulating product.expiryDate > minimumExpiryDateAllowed, and reject if this quantity < quantity requested
