import crypto from "crypto";

import {
  sequelize,
  Product,
  Reservation,
  Idempotency,
} from "../models/index.js";

export const createReservationService = async (body, idempotencyKey) => {
  const { product_id, quantity } = body;

  const requestHash = crypto
    .createHash("sha256")
    .update(JSON.stringify(body))
    .digest("hex");

  const existingKey = await Idempotency.findOne({
    where: {
      idempotency_key: idempotencyKey,
    },
  });

  if (existingKey) {
    if (existingKey.request_hash !== requestHash) {
      throw new Error("Idempotency key conflict");
    }

    return existingKey.response_data;
  }

  const transaction = await sequelize.transaction();

  try {
    const product = await Product.findByPk(product_id, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!product) {
      throw new Error("Product not found");
    }

    if (product.available_quantity < quantity) {
      throw new Error("Not enough stock");
    }

    product.available_quantity -= quantity;

    await product.save({ transaction });

    const reservation = await Reservation.create(
      {
        product_id,
        quantity,
        status: "PENDING",
        expires_at: new Date(Date.now() + 10 * 60 * 1000),
      },
      { transaction },
    );

    await Idempotency.create(
      {
        idempotency_key: idempotencyKey,
        request_hash: requestHash,
        response_data: reservation,
      },
      { transaction },
    );

    await transaction.commit();

    return reservation;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

export const getReservationByIdService = async (id) => {
  return await Reservation.findByPk(id);
};

export const confirmReservationService = async (id) => {
  const reservation = await Reservation.findByPk(id);

  if (!reservation) {
    throw new Error("Reservation not found");
  }

  if (reservation.status !== "PENDING") {
    throw new Error("Reservation already processed");
  }

  if (new Date() > reservation.expires_at) {
    throw new Error("Reservation expired");
  }

  reservation.status = "CONFIRMED";

  await reservation.save();

  return reservation;
};

export const releaseReservationService = async (id) => {
  const transaction = await sequelize.transaction();

  try {
    const reservation = await Reservation.findByPk(id, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!reservation) {
      throw new Error("Reservation not found");
    }

    if (
      reservation.status === "CONFIRMED" ||
      reservation.status === "RELEASED" ||
      reservation.status === "EXPIRED"
    ) {
      throw new Error("Reservation already processed");
    }

    const product = await Product.findByPk(reservation.product_id, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    product.available_quantity += reservation.quantity;

    product.available_quantity = Math.min(
      product.available_quantity + reservation.quantity,
      product.total_quantity,
    );

    await product.save({ transaction });

    reservation.status = "RELEASED";

    await reservation.save({ transaction });

    await transaction.commit();

    return reservation;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

export const expireReservationsService = async () => {
  const transaction = await sequelize.transaction();

  try {
    const reservations = await Reservation.findAll({
      where: {
        status: "PENDING",
      },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    for (const reservation of reservations) {
      if (new Date() > reservation.expires_at) {
        const product = await Product.findByPk(reservation.product_id, {
          transaction,
          lock: transaction.LOCK.UPDATE,
        });

        if (reservation.status !== "PENDING") {
          continue;
        }

        product.available_quantity += reservation.quantity;

        product.available_quantity = Math.min(
          product.available_quantity + reservation.quantity,
          product.total_quantity,
        );

        await product.save({ transaction });

        reservation.status = "EXPIRED";

        await reservation.save({ transaction });
      }
    }

    await transaction.commit();

    return reservations;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};
