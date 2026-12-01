import db from './db.js';

const addVolunteer = async (userId, projectId) => {
  const query = `
    INSERT INTO volunteer (user_id, project_id)
    VALUES ($1, $2)
    ON CONFLICT (user_id, project_id) DO NOTHING
    RETURNING user_id;
  `;
  const result = await db.query(query, [userId, projectId]);
  return result.rows.length > 0;
};

const removeVolunteer = async (userId, projectId) => {
  const query = `
    DELETE FROM volunteer
    WHERE user_id = $1 AND project_id = $2;
  `;
  await db.query(query, [userId, projectId]);
};

const isUserVolunteering = async (userId, projectId) => {
  const query = `
    SELECT 1 FROM volunteer
    WHERE user_id = $1 AND project_id = $2;
  `;
  const result = await db.query(query, [userId, projectId]);
  return result.rows.length > 0;
};

const getVolunteeredProjectsByUserId = async (userId) => {
  const query = `
    SELECT 
      p.project_id,
      p.title,
      p.description,
      p.project_date,
      p.organization_id,
      o.name AS organization_name
    FROM project p
    JOIN volunteer v ON p.project_id = v.project_id
    JOIN organization o ON p.organization_id = o.organization_id
    WHERE v.user_id = $1
    ORDER BY p.project_date;
  `;
  const result = await db.query(query, [userId]);
  return result.rows;
};

export {
  addVolunteer,
  removeVolunteer,
  isUserVolunteering,
  getVolunteeredProjectsByUserId
};