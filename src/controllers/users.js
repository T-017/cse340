import bcrypt from 'bcrypt';
import { createUser } from '../models/users.js';

const showUserRegistrationForm = (req, res) => {
  res.render('register', { title: 'Register' });
};

const processUserRegistrationForm = async (req, res) => {
  console.log('Registration form submitted');
  console.log('Request body:', req.body);

  const { name, email, password } = req.body;

  try {
    console.log('Hashing password...');
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    console.log('Password hashed');

    console.log('Creating user in database...');
    await createUser(name, email, passwordHash);
    console.log('User created');

    req.flash('success', 'Registration successful! Please log in.');
    res.redirect('/');
  } catch (error) {
    console.error('=== REGISTRATION ERROR ===');
    console.error(error);
    console.error('==========================');
    req.flash('error', 'An error occurred during registration. Please try again.');
    res.redirect('/register');
  }
};

export { showUserRegistrationForm, processUserRegistrationForm };