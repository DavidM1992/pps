const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const app = express();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const path = require('path');
const fs = require('fs');
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const dbConfig = {
  host: 'localhost',
  port: 3307,
  user: 'root',
  password: 'root',
  database: 'i6000183_neo_db',
  ssl: { rejectUnauthorized: false }
};

let pool;

(async () => {
  try {
    pool = await mysql.createPool(dbConfig);
    console.log('Pool creado, probando conexión...');
    await pool.execute('SELECT 1');
    console.log('Conectado a la base de datos');
  } catch (err) {
    console.error('Error al conectar a la base de datos:', err.stack);
    process.exit(1);
  }
})();


app.post('/api/register', async (req, res) => {
  try {
    const { nombre, mail, telefono, contraseña } = req.body;
    console.log('Datos recibidos:', { nombre, mail, telefono, contraseña });

    if (!nombre || !mail || !telefono || !contraseña) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const [result] = await pool.execute(
      'INSERT INTO clientes (nombre, mail, telefono, contraseña) VALUES (?, ?, ?, ?)',
      [nombre, mail, telefono, contraseña]
    );

    console.log('Cliente registrado:', { nombre, mail, telefono, id: result.insertId });
    res.status(201).json({ message: 'Cliente registrado exitosamente', userId: result.insertId });
  } catch (err) {
    console.error('Error en /api/register:', err.stack);
    res.status(500).json({ error: 'Error al registrar el cliente: ' + (err.message || 'Error desconocido') });
  }
});

app.post('/api/login', async (req, res) => {

  try {
    const { mail, contraseña } = req.body;
    console.log('Datos de login recibidos:', { mail, contraseña });

    if (mail === 'info@neoprint.com.ar' && contraseña === 'neografica') {
      console.log('Inicio de sesión como administrador');
      return res.status(200).json({
        message: 'Inicio de sesión exitoso como administrador',
        userId: 0,
        role: 'admin',
      });
    }

    if (!mail || !contraseña) {
      return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
    }

    const [rows] = await pool.execute(
      'SELECT id, nombre FROM clientes WHERE mail = ? AND contraseña = ?',
      [mail, contraseña]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const user = rows[0];
    console.log('Login exitoso:', { userId: user.id, nombre: user.nombre });
    res.status(200).json({ message: 'Login exitoso', userId: user.id, nombre: user.nombre });
  } catch (err) {
    console.error('Error en /api/login:', err.stack);
    res.status(500).json({ error: 'Error al iniciar sesión: ' + err.message });
  }
});

app.post('/api/finalize-purchase', upload.array('files', 10), async (req, res) => {
  try {
    console.log('Cuerpo de la solicitud recibido:', req.body);
    console.log('Archivos recibidos:', req.files);

    const { userId, cart } = req.body;
    if (!userId || !cart) {
      console.log('userId o cart no encontrados en req.body', { userId, cart });
      return res.status(400).json({ error: 'Datos de compra inválidos: userId o cart faltante' });
    }
    const cartData = JSON.parse(cart);
    console.log('Cart parseado:', cartData);

    if (!cartData || !Array.isArray(cartData) || cartData.length === 0) {
      return res.status(400).json({ error: 'Datos de compra inválidos' });
    }

    const total = cartData.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const cartJson = JSON.stringify(cartData);
    let filesJson = null;
    if (req.files && req.files.length > 0) {
      filesJson = JSON.stringify(req.files.map(file => ({
        originalname: file.originalname,
        path: file.path,
      })));
    } else {
      console.log('No se recibieron archivos');
    }

    const [result] = await pool.execute(
      'INSERT INTO compras (user_id, cart, files, total) VALUES (?, ?, ?, ?)',
      [userId, cartJson, filesJson, total]
    );
    const purchaseId = result.insertId;

    console.log('Compra finalizada:', { purchaseId });
    res.status(200).json({ message: 'Compra finalizada exitosamente: Por favor abone al alias: alias.neoprint y comparta el comprobante al whatsapp. muchas gracias!', purchaseId });
  } catch (err) {
    console.error('Error en /finalize-purchase - Detalle:', err.stack);
    res.status(500).json({ error: 'Error al finalizar la compra: ' + err.message });
  }
});


app.get('/api/pedidos', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        c.id as pedido_id,
        c.user_id,
        COALESCE(cl.nombre, 'Cliente Desconocido') as cliente_nombre, -- Maneja nulos
        c.cart,
        c.files,
        c.total,
        c.fecha
      FROM compras c
      LEFT JOIN clientes cl ON c.user_id = cl.id -- Usa LEFT JOIN para incluir pedidos sin cliente
      ORDER BY c.fecha DESC
    `);
    console.log('Pedidos recuperados con clientes:', rows);
    res.status(200).json(rows);
  } catch (err) {
    console.error('Error en /api/pedidos - Detalle:', err.stack);
    res.status(500).json({ error: 'Error al cargar los pedidos: ' + err.message });
  }
});


app.get('/api/download/:purchaseId/:fileIndex', async (req, res) => {
  try {
    const { purchaseId, fileIndex } = req.params;

    const [rows] = await pool.execute(
      'SELECT files FROM compras WHERE id = ?',
      [purchaseId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Pedido no encontrado' });

    const files = JSON.parse(rows[0].files || '[]');
    const file = files[fileIndex];
    if (!file) return res.status(404).json({ error: 'Archivo no encontrado' });

    const filePath = path.resolve(__dirname, file.path);
    if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'Archivo físico no encontrado' });

    const fileName = file.originalname || `file_${fileIndex}.dat`;
    res.download(filePath, fileName);
  } catch (err) {
    console.error('Error en descarga:', err);
    res.status(500).json({ error: 'Error al descargar archivo: ' + err.message });
  }
});


app.get('/clientes', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT id, nombre FROM clientes ORDER BY id ASC');
    console.log('Clientes recuperados:', rows);
    res.status(200).json(rows);
  } catch (err) {
    console.error('Error en /api/clientes - Detalle:', err.stack);
    res.status(500).json({ error: 'Error al cargar clientes: ' + err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));