const express = require('express')
const router = express.Router()
const Contact = require('../models/Contact')

// insert contact
router.post('/', async (req, res) => {
    try {
        const { fullname, email,inquiry_subject, phone, message } = req.body

        const contact = new Contact({
            fullname,
            email,
            inquiry_subject,
            phone,
            message
        })

        await contact.save()

        res.status(201).json({
            success: true,
            message: "Contact added successfully",
            contact
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error adding contact",
            error: error.message
        })
    }
})

// get all contacts
router.get('/', async (req, res) => {
    try {
        const contacts = await Contact.find()

        res.status(200).json({
            success: true,
            contacts
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching contacts",
            error: error.message
        })
    }
})

module.exports = router