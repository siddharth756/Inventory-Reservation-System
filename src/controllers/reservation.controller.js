import {
    createReservationService,
    getReservationByIdService,
    confirmReservationService,
    releaseReservationService,
    expireReservationsService
  } from '../services/reservation.service.js';
  
  export const createReservation = async (req, res) => {
    try {

      const idempotencyKey =
        req.headers['idempotency-key'];
  
      if (!idempotencyKey) {
        return res.status(400).json({
          success: false,
          message: 'Missing Idempotency-Key'
        });
      }
  
      const reservation =
        await createReservationService(
          req.body,
          idempotencyKey
        );
  
      res.status(201).json({
        success: true,
        data: reservation
      });
  
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };
  
  export const getReservationById = async (req, res) => {
    try {
  
      const reservation =
        await getReservationByIdService(
          req.params.id
        );
  
      res.json({
        success: true,
        data: reservation
      });
  
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };
  
  export const confirmReservation = async (req, res) => {
    try {
  
      const reservation =
        await confirmReservationService(
          req.params.id
        );
  
      res.json({
        success: true,
        data: reservation
      });
  
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };
  
  export const releaseReservation = async (req, res) => {
    try {
  
      const reservation =
        await releaseReservationService(
          req.params.id
        );
  
      res.json({
        success: true,
        data: reservation
      });
  
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };
  
  export const expireReservations = async (
    req,
    res
  ) => {
    try {
  
      const reservations =
        await expireReservationsService();
  
      res.json({
        success: true,
        data: reservations
      });
  
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };