const express = require('express');
const router = express.Router();
const presensiController = require('../controllers/presensiController');
const { authenticateToken, isAdmin } = require('../middleware/permissionMiddleware');

router.use(authenticateToken);

router.post('/check-in', [authenticateToken, presensiController.upload.single('image')], presensiController.checkIn);
router.post('/check-out', presensiController.checkOut);

// Tambahkan ROUTE laporan di sini
router.get('/daily-report', isAdmin, presensiController.dailyReport);
router.get('/report', isAdmin, presensiController.dailyReport);  // ← TAMBAHKAN INI


router.put('/:id', presensiController.updatePresensi);
router.delete('/:id', presensiController.deletePresensi);

module.exports = router;
