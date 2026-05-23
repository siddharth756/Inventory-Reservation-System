import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Idempotency = sequelize.define('Idempotency', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  idempotency_key: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  request_hash: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  response_data: {
    type: DataTypes.JSONB,
    allowNull: false
  }
}, {
  tableName: 'idempotency_keys',
  timestamps: true
});

export default Idempotency;