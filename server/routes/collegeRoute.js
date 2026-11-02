 express = require('express')
const routes = express.Router();
const College = require('../models/College')
// register API
routes.post('/register', async (req, res) => {
    try {
        const { name, description } = req.body
        if (!name || !description) {
            return res.json({ "msg": "All field are Mandatory" })
        }
        const c = await College.findOne({ name: name });
        if (c) {
            return res.json({ "msg": "College Already Exist" })
        }

        const clg = await new College({
            name: name,
            description: description,
            status: "active"
        });
        clg.save();
        return res.json({ "msg": "College Registered" })
    } catch (er) {
        console.error(er);
        return res.json({ "msg": "Server Error" })
    }
})

// all col(ege data view api
routes.get('/show', async (req, res) => {
    try {
        const a = await College.find({status:['active','inactive']});
        return res.json({ "msg": "Data fetched", "college": a })
    } catch (er) {
        console.error(er);
        return res.json({ "msg": "Server Error" })
    }
})


//college update api 
routes.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;
        await College.findByIdAndUpdate(id, {
            name: name,
            description: description
        })
        return res.json({ "msg": "College Update Successfully" })

    } catch (er) {
        console.error(er);
        return res.json({ "msg": "server error" })
    }
})



//college delete api 
routes.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await College.findByIdAndUpdate(id, { status: "delete" })
        return res.json({ "msg": "College Delete" })
    }
    catch (er) {
        console.error(er);
        return res.json({ "msg": "server error" })
    }
})


// api for home page and activated college
routes.get('/active', async (req, res) => {
    try {
        const data = await College.find({ status: "active" })
        return res.json({ "msg": "college fetched", "college": data })
    } catch (er) {
        console.error(er);
        return res.json({ "msg": "Server Error" })
    }
})

// block / unblock status api

routes.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body
        await College.findByIdAndUpdate(id, { status: status })
        return res.json({ "msg": "Statu update" })
    } catch (er) {
        console.error(er);
        return res.json({ "msg": "Server Error" })

    }
})


module.exports = routes