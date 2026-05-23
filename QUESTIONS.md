### Concurrency Handling
---

The system prevents inventory overselling by using PostgreSQL transactions and row-level locking.

**When a reservation request is received:**

1. A database transaction is started.  
2. The product row is locked using `SELECT ... FOR UPDATE`.  
3. Only one request can modify the product stock at a time.  
4. The system checks if enough inventory is available.  
5. If stock is available:  
   - `available_quantity` is reduced  
   - Reservation is created  
6. The transaction is committed.  

Because the product row is locked during the transaction, concurrent requests cannot reserve the same stock simultaneously.

**Example:**  

- Available stock = 1  
- 10 users try reserving at the same time  

**Result:**  
- 1 request succeeds  
- 9 requests fail  

This guarantees inventory consistency and prevents overselling.

---

### Idempotency Handling
---

The reservation API supports an `Idempotency-Key` header to prevent duplicate reservation creation when clients retry requests.

**Flow:**  

1. Client sends:  `Idempotency-Key`: unique-key
2. The system:  
- Hashes the request body  
- Stores:  
  - Idempotency key  
  - Request hash  
  - Response data  

**If the same key is received again:**  
- **Same request body →** return previous response  
- **Different request body →** return conflict error  

**Example:**  

- **First request:**  
- Key = `abc123`  
- Quantity = 2  
- Reservation is created successfully  

- **Retry same request:**  
- Key = `abc123`  
- Quantity = 2  
- System returns the existing reservation instead of creating a duplicate  

- **Conflict request:**  
- Key = `abc123`  
- Quantity = 5  
- System returns: `409 Conflict`  

This ensures safe retries and avoids duplicate inventory reservations.