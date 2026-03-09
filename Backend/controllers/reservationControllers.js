import reservationModel from "../models/reservationModels.js";

export const addReservation = async (req, res) => {
  try {
    const { name, email, phone, date, time, guests } = req.body;

    // validation
    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // create reservation
    const newReservation = new reservationModel({
      name,
      email,
      phone,
      date,
      time,
      guests,
    });

    // save to database
    await newReservation.save();

    res.status(201).json({
      success: true,
      message: "Reservation Added Successfully",
      data: newReservation,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const listReservations = async (req, res) => {
  try {
    const reservations = await reservationModel.find({}).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      message: "Reservations Retrieved Successfully",
      data: reservations,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
