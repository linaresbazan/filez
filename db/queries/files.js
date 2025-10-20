import db from "#db/client";

/** @returns the folder created according to the provided details */
export async function createFolder({ name }) {
  const sql = `
    INSERT INTO folders (name) 
    VALUES ($1) RETURNING *`;
  const values = [name];
  const { rows: folder } = await db.query(sql, values);
  return folder[0];
}

/** @returns the file created according to the provided details */
export async function createFile({ name, size, folder_id }) {
  const sql = `
    INSERT INTO files (name, size, folder_id) 
    VALUES ($1, $2, $3) RETURNING *`;
  const values = [name, size, folder_id];
  const { rows: file } = await db.query(sql, values);
  return file[0];
}

/** @returns all folders */
export async function getFolders() {
  const sql = `SELECT * FROM folders`;
  const { rows: folders } = await db.query(sql);
  return folders;
}

/** @returns all files */
export async function getFiles() {
  const sql = `
    SELECT files.*, folders.name AS folder_name
    FROM files
    JOIN folders ON files.folder_id = folders.id`;
  const { rows: files } = await db.query(sql);
  return files;
}

/** @returns all files */
export async function getFolder({ id }) {
  const sql = `
    SELECT folders.*, json_agg(files.*) AS files
    FROM folders
    JOIN files ON folders.id = files.folder_id
    WHERE folders.id = $1
    GROUP BY folders.id`;
  const values = [id];
  const { rows: folders } = await db.query(sql, values);
  if (!folders) return undefined;
  return folders[0];
}