DROP INDEX IF EXISTS idx_files_name_folder_id;
DROP TABLE IF EXISTS files;
DROP TABLE IF EXISTS folders;

CREATE TABLE folders (
    id SERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL
);

CREATE TABLE files (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    size INT NOT NULL,
    folder_id INT NOT NULL REFERENCES folders(id)
    ON DELETE CASCADE,
    UNIQUE (name, folder_id)
);

CREATE UNIQUE INDEX idx_files_name_folder_id ON files (name, folder_id);