const express = require('express');
const router = express.Router();
const contactsController = require('../controllers/contacts');

router.get('/', contactsController.list); 
router.post('/', contactsController.create);
router.get('/:id', contactsController.get);
router.patch('/:id', contactsController.update);
router.delete('/:id', contactsController.remove);

module.exports = router;