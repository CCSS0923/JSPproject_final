/**
 * 파일 경로: src/routes/userRoutes.js
 * 이 자바스크립트 파일은 JSP 프로젝트의 동작(이벤트 처리, 데이터 처리, 화면 제어 등)을 담당합니다.
 */
// src/routes/userRoutes.js

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/signup', userController.signup);
router.post('/login', userController.login);

// [추가됨] 회원 탈퇴 라우트
router.delete('/:id', userController.deleteUser);

module.exports = router;