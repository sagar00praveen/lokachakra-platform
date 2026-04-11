import { RequestHandler } from "express";
import StudentDetail from "../models/StudentDetail";

export const getStudentDetails: RequestHandler = async (req, res) => {
    try {
        const email = req.params.email;
        if (!email) {
            res.status(400).json({ success: false, message: "Email is required" });
            return;
        }

        const details = await StudentDetail.findOne({ email });

        if (!details) {
            res.status(404).json({ success: false, message: "Student details not found" });
            return;
        }

        res.json({ success: true, data: details });
    } catch (error) {
        console.error("Error fetching student details:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export const createStudentDetails: RequestHandler = async (req, res) => {
    try {
        const { email, name, age, address, phoneNumber } = req.body;

        if (!email || !name) {
            res.status(400).json({ success: false, message: "Email and name are required" });
            return;
        }

        // Using findOneAndUpdate with upsert to handle both creation and updating elegantly
        const details = await StudentDetail.findOneAndUpdate(
            { email },
            { email, name, age, address, phoneNumber },
            { new: true, upsert: true }
        );
        res.status(201).json({ success: true, data: details });
    } catch (error) {
        console.error("Error saving student details:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};