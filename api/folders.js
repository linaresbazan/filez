import express from 'express';
import { createFile, getFolder, getFolders } from "#db/queries/files";

const router = express.Router();
export default router;

router.get('/', async (req, res) => {
  const folders = await getFolders();

  return res.status(200).send(folders);
});


router.get('/:id', async (req, res) => {
  const { id } = req.params;
  console.log(id);
  const folder = await getFolder({ id: id });
  if (!folder) return res.status(404).send("Not Found");

  return res.status(200).send(folder);

});

router.post('/:id/files', async (req, res) => {
  if (!req.body) return res.status(400).send("Body is required");

  const { name, size } = req.body;
  const { id } = req.params;

  if (id != parseInt(id) || id < 0) return res.status(400).send("The provided id is not a positive integer.");
  if (size != parseInt(size) || size < 0) return res.status(400).send("The provided size is not a positive integer.");

  if (!name || !size) return res.status(400).send("Name and size are required");

  const file = await createFile({ name: name, size: size, folder_id: id });
  return res.status(201).send(file);
});