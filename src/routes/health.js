/**
 * @swagger
 * tags:
 *   name: Health
 *   description: 서버 상태 확인
 */

const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: 서버 상태 확인
 *     description: 서버가 정상적으로 동작하는지 확인합니다.
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: 서버 정상
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *                 version:
 *                   type: string
 *                   example: cicd-demo-v1
 *       500:
 *         description: 서버 내부 오류 발생
 */
router.get('/', (req, res) => {
    res.json({
        status: 'ok',
        version: 'cicd-demo-v1'
    });
});

module.exports = router;
// 조교 테스트: 의도적 문법 오류 (merge 금지)
const = ;
