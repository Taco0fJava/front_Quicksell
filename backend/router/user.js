const {Router}= require('express');
const router= Router();
router.get('/', (req, res) => {
    res.json({
        msg: 'sirve!'
    });
})

router.get('/2', (req, res) => {
    res.json({
        msg: 'sirve! por dos'
    });
})
module.exports= router;
