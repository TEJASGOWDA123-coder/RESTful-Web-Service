import mongoose from 'mongoose';
import personmodel from '../model/Person.js';


const getpersoncontroller = async (req, res) => {
    try {
        const persons = await personmodel.find({});
        res.status(200).json(persons);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}
const createpersoncontroller = async (req, res) => {
    try {
        const { name, age, gender, mobilenumber } = req.body;
        const newPerson = new personmodel({ name, age, gender, mobilenumber });
        await newPerson.save();
        res.status(201).json(newPerson);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}
const updatepersoncontroller = async (req, res) => {
    try {
        const { name, age, gender, mobilenumber } = req.body;
        const updatedPerson = await personmodel.findByIdAndUpdate(
            req.params.id,
            { name, age, gender, mobilenumber },
            { new: true }
        );
        if (!updatedPerson) {
            return res.status(404).json({ message: "Person not found" });
        }
        res.status(200).json(updatedPerson);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}
const deletepersoncontroller = async (req, res) => {
    try {
        const deletedPerson = await personmodel.findByIdAndDelete(req.params.id);
        if (!deletedPerson) {
            return res.status(404).json({ message: "Person not found" });
        }
        res.status(200).json({ message: "Person deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}
export { getpersoncontroller, createpersoncontroller, updatepersoncontroller, deletepersoncontroller };