import { SQLiteDatabase } from "expo-sqlite";

// INIT TABLE
export const initTable = async (db: SQLiteDatabase) => {
  await db.execAsync(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT,
        email TEXT,
        favorite INTEGER DEFAULT 0,
        created_at INTEGER
      );
  `);
};

// CREATE
export const createContact = async (
  db: SQLiteDatabase,
  data: { name: string; phone?: string; email?: string }
) => {
  const now = Date.now();

  await db.runAsync(
    `
      INSERT INTO contacts (name, phone, email, favorite, created_at)
      VALUES (?, ?, ?, ?, ?)
    `,
    [data.name, data.phone || null, data.email || null, 0, now]
  );
};

// READ
export const getAllContacts = async (db: SQLiteDatabase) => {
  return await db.getAllAsync(
    `SELECT * FROM contacts ORDER BY created_at DESC`
  );
};

export const getContactById = async (db: SQLiteDatabase, id: number) => {
  return await db.getFirstAsync(`SELECT * FROM contacts WHERE id = ?`, [id]);
};

// UPDATE CONTACT
export const updateContact = async (
  db: SQLiteDatabase,
  data: { id: number; name: string; phone?: string; email?: string }
) => {
  await db.runAsync(
    `
      UPDATE contacts
      SET name = ?, phone = ?, email = ?
      WHERE id = ?
    `,
    [data.name, data.phone || null, data.email || null, data.id]
  );
};

// TOGGLE FAVORITE
export const toggleFavorite = async (
  db: SQLiteDatabase,
  id: number,
  currentFavorite: number
) => {
  const newValue = currentFavorite === 1 ? 0 : 1;

  await db.runAsync(`UPDATE contacts SET favorite = ? WHERE id = ?`, [
    newValue,
    id,
  ]);
};

// DELETE
export const deleteContact = async (db: SQLiteDatabase, id: number) => {
  await db.runAsync(`DELETE FROM contacts WHERE id = ?`, [id]);
};

export const seedContacts = async (db: SQLiteDatabase) => {
  const countResult = await db.getFirstAsync<{ count: number }>(
    "SELECT COUNT(*) as count FROM contacts"
  );

  // Nếu bảng rỗng thì seed
  if (countResult.count === 0) {
    const now = Date.now();

    await db.runAsync(
      `INSERT INTO contacts (name, phone, email, favorite, created_at)
       VALUES (?, ?, ?, ?, ?)`,
      ["Nguyễn Văn A", "0909000111", "vana@example.com", 1, now]
    );

    await db.runAsync(
      `INSERT INTO contacts (name, phone, email, favorite, created_at)
       VALUES (?, ?, ?, ?, ?)`,
      ["Trần Thị B", "0908000222", "thib@example.com", 0, now]
    );

    await db.runAsync(
      `INSERT INTO contacts (name, phone, email, favorite, created_at)
       VALUES (?, ?, ?, ?, ?)`,
      ["Phạm Hoàng C", "0907666333", "hoangc@example.com", 1, now]
    );
  }
};
