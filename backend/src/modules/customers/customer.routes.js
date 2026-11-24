import { Router } from 'express';
import * as customerController from './customer.controller.js';
import authenticate from '../../middleware/authenticate.js';
import authorize from '../../middleware/authorize.js';
import validate from '../../middleware/validate.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import {
  listCustomersValidator,
  updateStatusValidator,
  addressValidator,
  noteValidator,
  emailValidator,
  customerIdValidator,
} from './customer.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(PERMISSIONS.CUSTOMERS_READ), listCustomersValidator, validate, customerController.listCustomers);
router.get('/stats', authorize(PERMISSIONS.CUSTOMERS_READ), customerController.getCustomerStats);
router.get('/:customerId', authorize(PERMISSIONS.CUSTOMERS_READ), customerIdValidator, validate, customerController.getCustomer);
router.patch('/:customerId/status', authorize(PERMISSIONS.CUSTOMERS_WRITE), updateStatusValidator, validate, customerController.updateCustomerStatus);
router.get('/:customerId/orders', authorize(PERMISSIONS.CUSTOMERS_READ), customerIdValidator, validate, customerController.getCustomerOrders);
router.get('/:customerId/addresses', authorize(PERMISSIONS.CUSTOMERS_READ), customerIdValidator, validate, customerController.getCustomerAddresses);
router.post('/:customerId/addresses', authorize(PERMISSIONS.CUSTOMERS_WRITE), addressValidator, validate, customerController.addCustomerAddress);
router.put('/:customerId/addresses/:addressId', authorize(PERMISSIONS.CUSTOMERS_WRITE), addressValidator, validate, customerController.updateCustomerAddress);
router.delete('/:customerId/addresses/:addressId', authorize(PERMISSIONS.CUSTOMERS_WRITE), customerIdValidator, validate, customerController.deleteCustomerAddress);
router.get('/:customerId/activity', authorize(PERMISSIONS.CUSTOMERS_READ), customerIdValidator, validate, customerController.getCustomerActivity);
router.get('/:customerId/notes', authorize(PERMISSIONS.CUSTOMERS_READ), customerIdValidator, validate, customerController.getCustomerNotes);
router.post('/:customerId/notes', authorize(PERMISSIONS.CUSTOMERS_WRITE), noteValidator, validate, customerController.addCustomerNote);
router.post('/:customerId/send-email', authorize(PERMISSIONS.CUSTOMERS_WRITE), emailValidator, validate, customerController.sendCustomerEmail);
router.get('/export', authorize(PERMISSIONS.CUSTOMERS_READ), customerController.exportCustomers);

export default router;
