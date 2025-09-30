// @description: Get All Contacts
//@route GET /api/contacts
//@access public

const getContacts = (req, res) =>{
    res.status(200).json({message:"Get all contacts"});
}

// @description: Create New Contact
//@route POST /api/contacts
//@access public

const getContact = (req, res) =>{
    res.status(200).json({message:`Get contacts for ${req.params.id}`});
}

// @description: Create New Contact
//@route POST /api/contacts
//@access public


const createContact = (req, res) =>{
    console.log("The request body is", req.body);
    res.status(201).json({message:"Create contact"});
}


// @description: Update a Contact
//@route PUT /api/contacts/:id
//@access public

const updateContact = (req, res) =>{
    res.status(201).json({message:`Update contact for ${req.params.id}`});
}


// @description: Delete a Contact
//@route DELETE /api/contacts/:id
//@access public

const deleteContact = (req, res) =>{
    res.status(200).json({message:`Delete contact for ${req.params.id}`});
}


module.exports = {getContacts, createContact, getContact,updateContact, deleteContact};