/* ============================================================
 * 暴龍學園大亂鬥 v2.5 HD - Pixel Pet × 1v1 Arena Brawler
 * - 已移除刷怪模式，專注於「高品質養成 + 練習室特訓 + 單挑競技場」
 * - 內部 2× HD 渲染 (960×600)，兼具像素角色銳利度與高清文字光影
 * - 保留 SAVE_KEY 'dino_academy_save_v2'，相容舊存檔
 * ============================================================ */

const SAVE_KEY = 'dino_academy_save_v2';

const CHARACTERS = {
    dino: {
        id: 'dino',
        name: '暴龍男孩',
        rarity: 'SR',
        title: '身穿暴龍衣的離家小霸王',
        traitShort: '幾天沒吃東西就會翹家！',
        traitDesc: '個性叛逆貪吃。若連續 2 天沒餵食會發出警告，第 3 天直接離家出走！',
        refuseBase: 0.36,
        moodDecayMult: 1.0,
        baseAtk: 14,
        baseHp: 120,
        baseCrit: 0.12,
        speedMult: 1.02,
        bars: [
            { label: '戰力', val: 78 },
            { label: '食慾', val: 95 },
            { label: '難度', val: 68 },
            { label: '暴躁', val: 80 }
        ],
        skills: {
            atk:    { name: '暴龍利爪', icon: '🐾', color: '#52b788' },
            dash:   { name: '猛龍衝刺', icon: '💨', color: '#38bdf8' },
            ranged: { name: '烈焰火球', icon: '🔥', color: '#fb923c' },
            shield: { name: '霸王戰吼', icon: '🛡️', color: '#4ade80' },
            slam:   { name: '地震重踏', icon: '💥', color: '#c084fc' }
        },
        quotes: {
            eat: ['真香...算你有良心！', '勉勉強強吃一口肉肉！', '嗷嗚！好吃！'],
            refuse: ['哼！今天不想吃！', '本暴龍才不聽你的！', '沒炸雞我不吃！'],
            poke1: ['......幹嘛？', '別一直戳本暴龍！'],
            poke2: ['再點我就離家出走喔！', '你很煩欸！'],
            poke3: ['看我暴龍鐵拳！！', '嗷嗚——咬你喔！']
        },
        rexTheme: { body: '#52b788', light: '#95d5b2', belly: '#ffd166', spike: '#f77f00', eye: '#fff3b0', flame: '#ff7b00' }
    },
    teacher: {
        id: 'teacher',
        name: '表意老師',
        rarity: 'SSR',
        title: '手持長槍的街頭武鬥派',
        traitShort: '愛打來打去，常出去跟人單挑！',
        traitDesc: '手癢難耐的長槍達人！時不時就會溜出門跟外面的人切磋，可能凱旋帶回金幣或掛彩回家。',
        refuseBase: 0.16,
        moodDecayMult: 0.85,
        baseAtk: 17,
        baseHp: 132,
        baseCrit: 0.16,
        speedMult: 1.05,
        bars: [
            { label: '戰力', val: 94 },
            { label: '食慾', val: 72 },
            { label: '難度', val: 50 },
            { label: '好戰', val: 98 }
        ],
        skills: {
            atk:    { name: '長槍突刺', icon: '🔱', color: '#a855f7' },
            dash:   { name: '疾風連刺', icon: '💨', color: '#38bdf8' },
            ranged: { name: '飛槍投擲', icon: '🏹', color: '#fb923c' },
            shield: { name: '格擋架勢', icon: '🛡️', color: '#4ade80' },
            slam:   { name: '旋風槍陣', icon: '🌀', color: '#c084fc' }
        },
        quotes: {
            eat: ['謝啦，吃完更有力氣打架！', '補充體力，待會再去切磋！', '不錯，剛好填肚子。'],
            refuse: ['剛打完架還沒胃口。', '先讓我揮兩下槍再吃！'],
            poke1: ['哦？想跟我單挑嗎？', '手癢了嗎？'],
            poke2: ['站好，老師要出槍囉！', '別偷戳，接招！'],
            poke3: ['吃我一記表意長槍！', '今天必須打一場！！'],
            brawlOut: ['手好癢！出去跟人打一架！', '聽說巷口有人很囂張，去看看！', '老師外出切磋一下，馬上回來！']
        },
        rexTheme: { body: '#6b517f', light: '#a387ba', belly: '#e2e8f0', spike: '#f5b841', eye: '#fef08a', flame: '#c084fc' }
    },
    chuuni: {
        id: 'chuuni',
        name: '中二男孩',
        rarity: 'SSR',
        title: '被黑暗封印的孤僻少年',
        traitShort: '性格孤僻常不吃飯，超難養！',
        traitDesc: '極度挑食孤僻（拒食率超高！），心情掉得快。但一旦把能力練高，暴擊傷害毀天滅地！',
        refuseBase: 0.70,
        moodDecayMult: 1.35,
        baseAtk: 16,
        baseHp: 110,
        baseCrit: 0.26,
        speedMult: 1.0,
        bars: [
            { label: '戰力', val: 88 },
            { label: '食慾', val: 24 },
            { label: '難度', val: 98 },
            { label: '孤僻', val: 96 }
        ],
        skills: {
            atk:    { name: '闇黑斬擊', icon: '🗡️', color: '#818cf8' },
            dash:   { name: '瞬影暗步', icon: '💨', color: '#38bdf8' },
            ranged: { name: '黑炎魔球', icon: '🔮', color: '#c084fc' },
            shield: { name: '孤獨結界', icon: '🛡️', color: '#4ade80' },
            slam:   { name: '深淵黑渦', icon: '🌑', color: '#a855f7' }
        },
        quotes: {
            eat: ['...哼，區區凡人供品勉強收下。', '吾之右眼說...這口還行。', '...別誤會，我只是怕封印失控。'],
            refuse: ['凡人的食物，吾不需要。', '......走開，別吵我。', '闇之力正在排斥這碗飯...'],
            poke1: ['......別觸碰禁忌。', '唔...右眼又在隱隱作痛。'],
            poke2: ['再靠近一步，就釋放封印了。', '孤獨，才是吾之宿命。'],
            poke3: ['汝竟敢喚醒深淵之炎！！', '漆黑烈焰，吞噬螢幕吧！！'],
            idle: ['...右眼封印快壓不住了。', '這世界...太吵鬧了。']
        },
        rexTheme: { body: '#272638', light: '#565278', belly: '#a855f7', spike: '#f43f5e', eye: '#ff4d6d', flame: '#ec4899' }
    }
};

const STAT_UPGRADE_CFG = [
    { id: 'atk',  name: '攻擊力強化', icon: '⚔️', color: 'uc-red',    baseCost: 160, step: 130, desc: '普攻與全部技能 +4 基礎傷害' },
    { id: 'hp',   name: '生命上限',   icon: '❤️', color: 'uc-green',  baseCost: 150, step: 120, desc: '單挑最大 HP +25，護盾更厚' },
    { id: 'spd',  name: '敏捷身法',   icon: '🏃', color: 'uc-blue',   baseCost: 140, step: 110, desc: '戰鬥移速 +6%，走位更流暢' },
    { id: 'chg',  name: '蓄力效率',   icon: '⚡', color: 'uc-gold',   baseCost: 180, step: 140, desc: '暴龍變身蓄力速度 +16%' },
    { id: 'app',  name: '乖巧食慾',   icon: '🍗', color: 'uc-orange', baseCost: 150, step: 120, desc: '降低拒食率 -7%、減緩餓肚子' },
    { id: 'crit', name: '暴擊爆發',   icon: '💥', color: 'uc-purple', baseCost: 200, step: 160, desc: '暴擊率 +4%、暴擊傷害 +12%' }
];

const SKILL_UPGRADE_CFG = [
    { id: 'atk',    name: '普攻連擊', icon: '🐾', color: 'uc-green',  baseCost: 200, step: 160, desc: '普攻威力 +16% 與更大蓄力' },
    { id: 'dash',   name: '衝刺突襲', icon: '💨', color: 'uc-blue',   baseCost: 220, step: 180, desc: '衝刺傷害 +20% 並縮短冷卻' },
    { id: 'ranged', name: '遠程彈幕', icon: '🔥', color: 'uc-orange', baseCost: 220, step: 180, desc: '彈幕威力 +20% 飛行更快' },
    { id: 'shield', name: '護盾戰吼', icon: '🛡️', color: 'uc-green',  baseCost: 200, step: 160, desc: '回血與護盾值 +18%' },
    { id: 'slam',   name: '範圍震地', icon: '💥', color: 'uc-purple', baseCost: 260, step: 210, desc: '震地範圍與威力 +22%' },
    { id: 'rex',    name: '暴龍變身', icon: '🦖', color: 'uc-red',    baseCost: 300, step: 260, desc: '變身持續 +1.0s，吐息傷害 +22%' }
];

const DIFF_CONFIG = {
    normal: { label: '普通', hpMult: 0.85, dmgMult: 0.78, aiSpeed: 1.25, coinMult: 1.0 },
    hard:   { label: '菁英', hpMult: 1.15, dmgMult: 1.0,  aiSpeed: 1.0,  coinMult: 1.5 },
    hell:   { label: '霸王', hpMult: 1.5,  dmgMult: 1.28, aiSpeed: 0.78, coinMult: 2.2 }
};

const RANDOM_NAMES = ['暴龍大師', '阿豪', '小櫻', '闇影騎士', '雞腿獵人', '長槍教官', '豆花', 'Rex王', '小明'];

const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

/* ==================== CrazyGames SDK v3 安全封裝 ==================== */
class CrazyGamesBridge {
    constructor() { this.sdk = null; }
    async init() {
        try {
            if (window.CrazyGames && window.CrazyGames.SDK) {
                await window.CrazyGames.SDK.init();
                this.sdk = window.CrazyGames.SDK;
            }
        } catch (_) {}
    }
    gameplayStart() { try { this.sdk?.game?.gameplayStart(); } catch (_) {} }
    gameplayStop()  { try { this.sdk?.game?.gameplayStop(); } catch (_) {} }
    happytime()     { try { this.sdk?.game?.happytime(); } catch (_) {} }
}

/* ==================== 純 Web Audio 8-bit 音效引擎 ==================== */
class PixelAudio {
    constructor() {
        this.enabled = true;
        this.bgmEnabled = true;
        this.ctx = null;
        this.bgmTimer = null;
        this.bgmStep = 0;
        this.bgmMode = 'room';
    }
    unlock() {
        if (!this.ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            this.ctx = new AC();
        }
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    }
    tone(freq, dur = 0.08, type = 'square', vol = 0.07, delay = 0, slideTo = null) {
        if (!this.enabled) return;
        this.unlock();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime + delay;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, now);
            if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + dur);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(vol, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + dur + 0.02);
        } catch (_) {}
    }
    playClick()  { this.tone(620, 0.05, 'square', 0.045, 0, 760); }
    playTick()   { this.tone(480 + Math.random() * 140, 0.04, 'triangle', 0.055); }
    playEat()    { this.tone(523, 0.07, 'square', 0.06, 0); this.tone(659, 0.07, 'square', 0.06, 0.08); this.tone(784, 0.12, 'square', 0.06, 0.16); }
    playHappy()  { this.tone(587, 0.07, 'triangle', 0.08, 0); this.tone(784, 0.07, 'triangle', 0.08, 0.07); this.tone(1046, 0.14, 'triangle', 0.08, 0.14); }
    playRefuse() { this.tone(240, 0.1, 'sawtooth', 0.06, 0, 170); this.tone(180, 0.14, 'sawtooth', 0.06, 0.1, 130); }
    playHit(heavy = false) {
        if (heavy) {
            this.tone(160, 0.16, 'sawtooth', 0.11, 0, 52);
            this.tone(90, 0.18, 'square', 0.09, 0.02, 40);
        } else {
            this.tone(300, 0.07, 'square', 0.06, 0, 110);
        }
    }
    playSlash()  { this.tone(740, 0.09, 'sawtooth', 0.06, 0, 190); }
    playCharge() { this.tone(260, 0.1, 'triangle', 0.05, 0, 520); }
    playShield() { this.tone(392, 0.09, 'triangle', 0.08, 0); this.tone(587, 0.14, 'triangle', 0.08, 0.08); }
    playRoar()   { this.tone(190, 0.22, 'sawtooth', 0.11, 0, 82); this.tone(130, 0.28, 'square', 0.09, 0.09, 55); }
    playTransform() {
        [220, 277, 330, 440, 554, 659, 880].forEach((n, i) => this.tone(n, 0.12, 'sawtooth', 0.085, i * 0.055));
        this.tone(110, 0.5, 'sawtooth', 0.13, 0.22, 55);
    }
    playLevelUp()  { [523, 659, 784, 1046, 1318].forEach((n, i) => this.tone(n, 0.12, 'square', 0.07, i * 0.07)); }
    playGachaWin() { [523, 659, 784, 659, 1046].forEach((n, i) => this.tone(n, 0.14, 'triangle', 0.09, i * 0.09)); }
    playFail()     { [330, 294, 247, 196].forEach((n, i) => this.tone(n, 0.16, 'sawtooth', 0.06, i * 0.1)); }
    setBgmMode(mode) { this.bgmMode = mode; }
    startBgm() {
        if (this.bgmTimer) return;
        const roomSeq   = [262, 0, 330, 0, 392, 0, 330, 0, 294, 0, 349, 0, 392, 0, 440, 0];
        const combatSeq = [196, 196, 294, 0, 196, 233, 262, 0, 175, 175, 262, 0, 220, 0, 294, 0];
        this.bgmTimer = setInterval(() => {
            if (!this.enabled || !this.bgmEnabled || !this.ctx || this.ctx.state !== 'running') return;
            const seq = this.bgmMode === 'combat' ? combatSeq : roomSeq;
            const n = seq[this.bgmStep % seq.length];
            this.bgmStep++;
            if (n > 0) this.tone(n, this.bgmMode === 'combat' ? 0.11 : 0.14, this.bgmMode === 'combat' ? 'triangle' : 'sine', 0.02);
        }, 230);
    }
}

/* ==================== 高清像素角色繪製器 ==================== */
const PixelSprites = {
    drawCharacter(ctx, charId, opts = {}) {
        const {
            x = 0, y = 0, dir = 1, scale = 1, time = 0,
            state = 'idle', suitVariant = 0, hitFlash = 0,
            isTransformed = false, shieldActive = false, charging = false,
            actionProg = 0, blink = false, sleeping = false,
            squashX = 1, squashY = 1
        } = opts;

        ctx.save();
        ctx.translate(x, y);

        if (!sleeping) {
            const shadowW = isTransformed ? 34 : 17;
            ctx.fillStyle = 'rgba(18, 16, 32, 0.30)';
            ctx.beginPath();
            ctx.ellipse(0, 2, shadowW * Math.max(0.7, scale * 0.92), (isTransformed ? 8.5 : 5.2) * scale, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        if (charging) {
            const pulse = 1 + Math.sin(time * 18) * 0.12;
            ctx.save();
            ctx.strokeStyle = 'rgba(253, 224, 71, 0.9)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(0, -16 * scale, 24 * pulse * scale, 28 * pulse * scale, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = 'rgba(253, 224, 71, 0.18)';
            ctx.fill();
            ctx.restore();
        }

        ctx.scale(dir * scale * squashX, scale * squashY);

        if (isTransformed) {
            this.drawGiantTRex(ctx, this.getRexTheme(charId, suitVariant), { time, state, hitFlash, actionProg });
        } else {
            if (sleeping) { ctx.translate(0, -8); ctx.rotate(-Math.PI / 2); }
            if (hitFlash > 0.15) ctx.filter = 'brightness(2.3) saturate(0.25)';
            if (charId === 'teacher') this.drawTeacher(ctx, { time, state, actionProg, blink, sleeping });
            else if (charId === 'chuuni') this.drawChuuni(ctx, { time, state, actionProg, blink, sleeping });
            else this.drawDinoBoy(ctx, { time, state, suitVariant, actionProg, blink, sleeping });
            ctx.filter = 'none';
        }
        ctx.restore();

        if (shieldActive) {
            ctx.save();
            const r = (isTransformed ? 46 : 30) * scale;
            const cy = y - (isTransformed ? 34 : 25) * scale;
            ctx.strokeStyle = 'rgba(74, 222, 128, 0.92)';
            ctx.fillStyle = 'rgba(74, 222, 128, 0.15)';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.arc(x, cy, r + Math.sin(time * 10) * 2, 0, Math.PI * 2);
            ctx.fill(); ctx.stroke();
            ctx.restore();
        }
    },

    getRexTheme(charId, suitVariant) {
        if (charId === 'dino') {
            const pals = [
                CHARACTERS.dino.rexTheme,
                { body: '#e63946', light: '#ff8fa3', belly: '#ffe066', spike: '#ffb703', eye: '#fff', flame: '#ff4d6d' },
                { body: '#2563eb', light: '#7dd3fc', belly: '#fef08a', spike: '#38bdf8', eye: '#fff', flame: '#38bdf8' }
            ];
            return pals[suitVariant % pals.length];
        }
        return (CHARACTERS[charId] || CHARACTERS.dino).rexTheme;
    },

    drawDinoBoy(ctx, { time, state, suitVariant, actionProg, blink, sleeping }) {
        const p = 2, outline = '#231b24';
        const pals = [
            { main: '#52b788', light: '#95d5b2' },
            { main: '#e63946', light: '#ff8fa3' },
            { main: '#3a86ff', light: '#90e0ef' }
        ];
        const pal = pals[suitVariant % pals.length];
        const isWalk = state === 'walk' || state === 'run';
        const isAtk = state === 'punch' || state === 'attack' || state === 'dash';
        const isRoar = state === 'roar' || state === 'slam';
        const bob = isWalk ? Math.abs(Math.sin(time * 14)) * -3 : Math.sin(time * 3.5) * -1.1;
        const legSwing = isWalk ? Math.sin(time * 14) * 3.5 : (isAtk ? 3 : 0);
        const tailWag = Math.round(Math.sin(time * (isWalk || isAtk ? 16 : 4.5)) * 1.6);

        if (state === 'dash') { ctx.translate(4, 2); ctx.rotate(0.28); }
        ctx.translate(0, bob);

        ctx.fillStyle = outline;
        ctx.fillRect(-13 * p, (-9 + tailWag) * p, 7 * p, 6 * p);
        ctx.fillRect(-16 * p, (-11 + tailWag) * p, 4 * p, 5 * p);
        ctx.fillStyle = pal.main;
        ctx.fillRect(-12 * p, (-8 + tailWag) * p, 6 * p, 4 * p);
        ctx.fillRect(-15 * p, (-10 + tailWag) * p, 4 * p, 3 * p);
        ctx.fillStyle = '#f77f00';
        ctx.fillRect(-11 * p, (-10 + tailWag) * p, 2 * p, 2 * p);
        ctx.fillRect(-14 * p, (-12 + tailWag) * p, 2 * p, 2 * p);

        [(-6 + legSwing * 0.4) * p, (1 - legSwing * 0.4) * p].forEach(xx => {
            ctx.fillStyle = outline; ctx.fillRect(xx, -6 * p, 5 * p, 4 * p); ctx.fillRect(xx, -3 * p, 6 * p, 3 * p);
            ctx.fillStyle = '#2b2d42'; ctx.fillRect(xx + p, -6 * p, 3 * p, 3 * p);
            ctx.fillStyle = '#e63946'; ctx.fillRect(xx + p, -3 * p, 4 * p, p);
            ctx.fillStyle = '#fff'; ctx.fillRect(xx + p, -2 * p, 4 * p, p);
        });

        ctx.fillStyle = outline; ctx.fillRect(-7 * p, -13 * p, 14 * p, 8 * p); ctx.fillRect(-9 * p, -12 * p, 2 * p, 6 * p);
        ctx.fillStyle = pal.main; ctx.fillRect(-6 * p, -12 * p, 12 * p, 6 * p);
        ctx.fillStyle = '#ffd166'; ctx.fillRect(0, -12 * p, 5 * p, 6 * p);
        ctx.fillStyle = '#f77f00';
        ctx.fillRect(0, -10 * p, 5 * p, p); ctx.fillRect(0, -8 * p, 5 * p, p);
        ctx.fillRect(-8 * p, -11 * p, p, 2 * p); ctx.fillRect(-8 * p, -8 * p, p, 2 * p);

        ctx.translate(0, Math.sin(time * 3.5 + 0.6) * 0.6);
        ctx.fillStyle = outline; ctx.fillRect(-8 * p, -26 * p, 17 * p, 14 * p); ctx.fillRect(-9 * p, -24 * p, 19 * p, 10 * p);
        ctx.fillStyle = '#f77f00';
        ctx.fillRect(-5 * p, -28 * p, 3 * p, 2 * p); ctx.fillRect(0, -28 * p, 3 * p, 2 * p); ctx.fillRect(5 * p, -27 * p, 3 * p, 2 * p);
        ctx.fillRect(-10 * p, -22 * p, 2 * p, 3 * p); ctx.fillRect(-10 * p, -18 * p, 2 * p, 3 * p);
        ctx.fillStyle = pal.main; ctx.fillRect(-8 * p, -25 * p, 17 * p, 12 * p);
        ctx.fillStyle = pal.light; ctx.fillRect(-6 * p, -24 * p, 13 * p, 2 * p);
        ctx.fillStyle = '#ffd166'; ctx.fillRect(-1 * p, -23 * p, 3 * p, 2 * p);
        ctx.fillStyle = outline; ctx.fillRect(0, -23 * p, p, 2 * p);
        ctx.fillStyle = '#fff';
        ctx.fillRect(-2 * p, -20 * p, 2 * p, 2 * p); ctx.fillRect(2 * p, -20 * p, 2 * p, 2 * p); ctx.fillRect(6 * p, -20 * p, 2 * p, 2 * p);

        ctx.fillStyle = '#ffd6ba'; ctx.fillRect(-4 * p, -18 * p, 11 * p, 6 * p);
        ctx.fillStyle = '#4a2c18';
        ctx.fillRect(-5 * p, -19 * p, 12 * p, 2 * p); ctx.fillRect(-5 * p, -17 * p, 2 * p, 4 * p);
        ctx.fillRect(-2 * p, -17 * p, 2 * p, p); ctx.fillRect(2 * p, -17 * p, 2 * p, p); ctx.fillRect(5 * p, -17 * p, 2 * p, p);

        if (sleeping || blink) {
            ctx.fillStyle = outline; ctx.fillRect(-1 * p, -15 * p, 2 * p, p); ctx.fillRect(4 * p, -15 * p, 2 * p, p);
        } else {
            ctx.fillStyle = '#fff'; ctx.fillRect(-1 * p, -16 * p, 2 * p, 2 * p); ctx.fillRect(4 * p, -16 * p, 2 * p, 2 * p);
            ctx.fillStyle = outline; ctx.fillRect(0, -16 * p, p, 2 * p); ctx.fillRect(5 * p, -16 * p, p, 2 * p);
        }
        if (isRoar || state === 'yawn') { ctx.fillStyle = '#ef4444'; ctx.fillRect(2 * p, -13 * p, 3 * p, 2 * p); }

        if (isAtk) {
            const jab = Math.sin(Math.min(1, actionProg || 0.5) * Math.PI) * 8;
            ctx.fillStyle = '#ff4d6d'; ctx.fillRect((4 + jab) * p, -11 * p, 6 * p, 5 * p);
            ctx.strokeStyle = outline; ctx.lineWidth = 2; ctx.strokeRect((4 + jab) * p, -11 * p, 6 * p, 5 * p);
            ctx.fillStyle = '#ffd166'; ctx.fillRect((4 + jab) * p, -7 * p, 6 * p, 2 * p);
        } else if (state === 'lift') {
            const up = (Math.sin(time * 8) + 1) * 4;
            const by = (-15 - up) * p;
            ctx.fillStyle = '#9aa5b1'; ctx.fillRect(-4 * p, by, 14 * p, 2 * p);
            ctx.fillStyle = '#334155'; ctx.fillRect(-6 * p, by - 2 * p, 3 * p, 6 * p); ctx.fillRect(9 * p, by - 2 * p, 3 * p, 6 * p);
        } else {
            ctx.fillStyle = outline; ctx.fillRect(3 * p, -10 * p, 4 * p, 4 * p);
            ctx.fillStyle = pal.main; ctx.fillRect(4 * p, -9 * p, 2 * p, 2 * p);
        }
    },

    drawTeacher(ctx, { time, state, actionProg, blink, sleeping }) {
        const p = 2, outline = '#22161c';
        const hairDark = '#4a3022', hairMid = '#6b4632', bunTie = '#7d5aa6';
        const coat = '#6c547f', coatDark = '#4e3c5e', inner = '#1f2229', pants = '#2c2938', skin = '#ffd6ba';

        const isWalk = state === 'walk' || state === 'run';
        const isAtk = state === 'punch' || state === 'attack' || state === 'dash';
        const isSlam = state === 'slam' || state === 'roar';
        const bob = isWalk ? Math.abs(Math.sin(time * 13)) * -2.8 : Math.sin(time * 3.2) * -1.0;
        const legSwing = isWalk ? Math.sin(time * 13) * 3.2 : (isAtk ? 3 : 0);

        if (state === 'dash') { ctx.translate(4, 2); ctx.rotate(0.22); }
        ctx.translate(0, bob);

        const lx = (-5 + legSwing * 0.35) * p, rx = (1 - legSwing * 0.35) * p;
        ctx.fillStyle = outline; ctx.fillRect(-6 * p, -4 * p, 12 * p, 4 * p);
        ctx.fillStyle = pants; ctx.fillRect(lx, -5 * p, 4 * p, 3 * p); ctx.fillRect(rx, -5 * p, 4 * p, 3 * p);
        ctx.fillStyle = '#3f3b4a'; ctx.fillRect(lx, -2 * p, 5 * p, 2 * p); ctx.fillRect(rx, -2 * p, 5 * p, 2 * p);

        ctx.fillStyle = outline; ctx.fillRect(-7 * p, -13 * p, 14 * p, 9 * p);
        ctx.fillStyle = inner; ctx.fillRect(-5 * p, -12 * p, 10 * p, 8 * p);
        ctx.fillStyle = coat; ctx.fillRect(-6 * p, -12 * p, 4 * p, 8 * p); ctx.fillRect(2 * p, -12 * p, 4 * p, 8 * p);
        ctx.fillStyle = coatDark; ctx.fillRect(-6 * p, -12 * p, p, 8 * p); ctx.fillRect(5 * p, -12 * p, p, 8 * p);
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(-2 * p, -12 * p, p, 3 * p); ctx.fillRect(1 * p, -12 * p, p, 3 * p);
        ctx.fillStyle = '#f1f5f9'; ctx.fillRect(-1 * p, -9 * p, 2.5 * p, 3 * p);
        ctx.fillStyle = coat; ctx.fillRect(-8 * p, -11 * p, 2 * p, 5 * p);
        ctx.fillStyle = skin; ctx.fillRect(-8 * p, -6 * p, 2 * p, 2 * p);

        ctx.save();
        ctx.translate(0, Math.sin(time * 3.2 + 0.5) * 0.5);
        ctx.fillStyle = outline; ctx.fillRect(-11 * p, -26 * p, 6 * p, 6 * p);
        ctx.fillStyle = bunTie; ctx.fillRect(-7 * p, -24 * p, 2 * p, 3 * p);
        ctx.fillStyle = hairDark; ctx.fillRect(-10 * p, -25 * p, 4 * p, 4 * p);
        ctx.fillStyle = outline; ctx.fillRect(-7 * p, -25 * p, 15 * p, 13 * p); ctx.fillRect(-8 * p, -23 * p, 17 * p, 9 * p);
        ctx.fillStyle = hairMid; ctx.fillRect(-6 * p, -24 * p, 13 * p, 11 * p);
        ctx.fillStyle = hairDark; ctx.fillRect(-6 * p, -24 * p, 3 * p, 4 * p); ctx.fillRect(5 * p, -23 * p, 2 * p, 5 * p);
        ctx.fillStyle = skin; ctx.fillRect(-4 * p, -20 * p, 10 * p, 7 * p);
        ctx.fillStyle = hairMid; ctx.fillRect(-4 * p, -21 * p, 3 * p, 3 * p); ctx.fillRect(3 * p, -21 * p, 3 * p, 3 * p);
        ctx.fillStyle = hairDark; ctx.fillRect(-5 * p, -20 * p, 2 * p, 5 * p); ctx.fillRect(5 * p, -20 * p, 2 * p, 5 * p);
        ctx.fillStyle = outline; ctx.fillRect(-3 * p, -19 * p, 3 * p, p); ctx.fillRect(2 * p, -19 * p, 3 * p, p);
        ctx.fillRect(-4 * p, -18 * p, 4 * p, 4 * p); ctx.fillRect(1 * p, -18 * p, 4 * p, 4 * p); ctx.fillRect(0, -17 * p, p, p);
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(-3 * p, -17 * p, 2 * p, 2 * p); ctx.fillRect(2 * p, -17 * p, 2 * p, 2 * p);
        if (sleeping || blink) {
            ctx.fillStyle = outline; ctx.fillRect(-3 * p, -16 * p, 2 * p, p); ctx.fillRect(2 * p, -16 * p, 2 * p, p);
        } else {
            ctx.fillStyle = '#1e1b2e'; ctx.fillRect(-2 * p, -17 * p, 1.5 * p, 2 * p); ctx.fillRect(3 * p, -17 * p, 1.5 * p, 2 * p);
        }
        ctx.restore();

        ctx.save();
        let spearX = 8 * p, spearY = -9 * p, spearAngle = 0.04 * Math.sin(time * 2.5);
        if (isAtk) { spearAngle = Math.PI / 2 - 0.12; spearX = (6 + Math.sin(Math.min(1, actionProg || 0.5) * Math.PI) * 9) * p; }
        else if (isSlam) { spearAngle = time * 26; spearX = 4 * p; spearY = -12 * p; }
        else if (state === 'happy') { spearAngle = Math.sin(time * 9) * 0.65; }
        ctx.translate(spearX, spearY);
        ctx.rotate(spearAngle);
        ctx.fillStyle = skin; ctx.fillRect(-2 * p, -1 * p, 3 * p, 3 * p);
        ctx.fillStyle = outline; ctx.fillRect(-1 * p, -20 * p, 2.5 * p, 30 * p);
        ctx.fillStyle = '#6f4529'; ctx.fillRect(-0.5 * p, -19 * p, 1.5 * p, 28 * p);
        ctx.fillStyle = '#f4c44e'; ctx.fillRect(-1.5 * p, -22 * p, 3.5 * p, 2 * p);
        ctx.fillStyle = outline;
        ctx.beginPath(); ctx.moveTo(0.25 * p, -32 * p); ctx.lineTo(3.2 * p, -22 * p); ctx.lineTo(-2.7 * p, -22 * p); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.moveTo(0.25 * p, -29 * p); ctx.lineTo(2 * p, -22.5 * p); ctx.lineTo(-1.5 * p, -22.5 * p); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(0.2 * p, -28 * p, 1.2 * p, 5.5 * p);
        ctx.restore();
    },

    drawChuuni(ctx, { time, state, actionProg, blink, sleeping }) {
        const p = 2, outline = '#17151f', hair = '#262436', hairHi = '#454060', uniform = '#221f2b', skin = '#ffd8be';
        const isWalk = state === 'walk' || state === 'run';
        const isAtk = state === 'punch' || state === 'attack' || state === 'dash';
        const isMoody = state === 'refuse' || state === 'roar' || state === 'slam' || state === 'talk';
        const bob = isWalk ? Math.abs(Math.sin(time * 12)) * -2.2 : Math.sin(time * 2.8) * -0.9;
        const legSwing = isWalk ? Math.sin(time * 12) * 2.8 : (isAtk ? 3 : 0);

        if (state === 'dash') { ctx.translate(4, 2); ctx.rotate(0.26); }
        ctx.translate(0, bob);

        if (isMoody || isAtk) {
            ctx.save();
            ctx.globalAlpha = 0.25 + Math.sin(time * 16) * 0.12;
            ctx.fillStyle = '#9333ea';
            ctx.beginPath(); ctx.ellipse(0, -14 * p, 12 * p, 15 * p, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = outline; ctx.fillRect(-10 * p, -12 * p, 5 * p, 8 * p);
        ctx.fillStyle = '#474459'; ctx.fillRect(-9 * p, -11 * p, 3 * p, 6 * p);

        const lx = (-5 + legSwing * 0.35) * p, rx = (1 - legSwing * 0.35) * p;
        ctx.fillStyle = outline; ctx.fillRect(lx, -5 * p, 4.5 * p, 5 * p); ctx.fillRect(rx, -5 * p, 4.5 * p, 5 * p);
        ctx.fillStyle = uniform; ctx.fillRect(lx + 0.5 * p, -5 * p, 3.5 * p, 3 * p); ctx.fillRect(rx + 0.5 * p, -5 * p, 3.5 * p, 3 * p);
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(lx + 0.5 * p, -2 * p, 4 * p, 2 * p); ctx.fillRect(rx + 0.5 * p, -2 * p, 4 * p, 2 * p);

        ctx.fillStyle = outline; ctx.fillRect(-6 * p, -13 * p, 13 * p, 9 * p);
        ctx.fillStyle = uniform; ctx.fillRect(-5 * p, -12 * p, 11 * p, 7 * p);
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(-1 * p, -12 * p, 3.5 * p, 7 * p);
        ctx.fillStyle = '#f5b841';
        ctx.fillRect(-2 * p, -11.5 * p, 1.3 * p, 1.3 * p);
        ctx.fillRect(-2 * p, -9.2 * p, 1.3 * p, 1.3 * p);
        ctx.fillRect(-2 * p, -6.9 * p, 1.3 * p, 1.3 * p);

        if (isAtk) {
            const swing = Math.sin(Math.min(1, actionProg || 0.5) * Math.PI);
            ctx.beginPath(); ctx.arc(8 * p, -10 * p, 9 * p * swing + 2, -1.2, 1.2);
            ctx.strokeStyle = '#e879f9'; ctx.lineWidth = 3; ctx.stroke();
            ctx.fillStyle = skin; ctx.fillRect(5 * p, -10 * p, 4 * p, 3 * p);
        } else {
            ctx.fillStyle = uniform; ctx.fillRect(4 * p, -11 * p, 3 * p, 5 * p);
            ctx.fillStyle = skin; ctx.fillRect(4 * p, -6 * p, 2.5 * p, 2 * p);
        }

        ctx.save();
        ctx.translate(0, Math.sin(time * 2.8 + 0.5) * 0.4);
        ctx.fillStyle = outline; ctx.fillRect(-4 * p, -29 * p, 3 * p, 3 * p);
        ctx.fillStyle = hair; ctx.fillRect(-3 * p, -28 * p, 2 * p, 2 * p);
        ctx.fillStyle = outline;
        ctx.fillRect(-8 * p, -25 * p, 17 * p, 12 * p); ctx.fillRect(-10 * p, -21 * p, 20 * p, 6 * p); ctx.fillRect(-6 * p, -27 * p, 13 * p, 3 * p);
        ctx.fillStyle = hair;
        ctx.fillRect(-7 * p, -24 * p, 15 * p, 10 * p); ctx.fillRect(-9 * p, -20 * p, 18 * p, 4 * p);
        ctx.fillStyle = hairHi; ctx.fillRect(-5 * p, -24 * p, 4 * p, 2 * p); ctx.fillRect(2 * p, -23 * p, 3 * p, 2 * p);
        ctx.fillStyle = skin; ctx.fillRect(-4 * p, -18 * p, 10 * p, 6 * p);
        ctx.fillStyle = hair;
        ctx.fillRect(-5 * p, -19 * p, 11 * p, 2.5 * p);
        ctx.fillRect(-3 * p, -17 * p, 2 * p, 2.5 * p); ctx.fillRect(2 * p, -17 * p, 1.5 * p, 2.5 * p); ctx.fillRect(5 * p, -18 * p, 2 * p, 3 * p);
        if (sleeping || blink) {
            ctx.fillStyle = outline; ctx.fillRect(-2 * p, -15 * p, 3 * p, p); ctx.fillRect(3 * p, -15 * p, 3 * p, p);
        } else {
            ctx.fillStyle = '#fff'; ctx.fillRect(-2 * p, -16 * p, 2.5 * p, 2 * p); ctx.fillRect(3 * p, -16 * p, 2.5 * p, 2 * p);
            ctx.fillStyle = isMoody || isAtk ? '#f43f5e' : '#1b1826'; ctx.fillRect(-1 * p, -16 * p, 1.5 * p, 2 * p);
            ctx.fillStyle = '#1b1826'; ctx.fillRect(4 * p, -16 * p, 1.5 * p, 2 * p);
            ctx.fillStyle = outline; ctx.fillRect(-2 * p, -16.5 * p, 3 * p, p); ctx.fillRect(3 * p, -16.5 * p, 3 * p, p);
        }
        ctx.restore();
    },

    drawGiantTRex(ctx, theme, { time, state, hitFlash, actionProg }) {
        const p = 3, outline = '#17111e';
        const isWalk = state === 'walk' || state === 'run';
        const isAtk = state === 'punch' || state === 'attack' || state === 'dash';
        const isRoar = state === 'roar' || state === 'slam' || state === 'ranged';
        const stomp = isWalk ? Math.abs(Math.sin(time * 12)) * -4 : Math.sin(time * 4) * -1.5;
        const legMove = isWalk ? Math.sin(time * 12) * 3.5 : 0;
        const jawOpen = isRoar ? 4 : (isAtk ? Math.sin(Math.min(1, actionProg || 0.5) * Math.PI) * 5 : (Math.sin(time * 6) > 0.7 ? 2 : 0));
        const tailSway = Math.sin(time * 6.5) * 2;

        ctx.save();
        ctx.globalAlpha = 0.36 + Math.sin(time * 15) * 0.14;
        ctx.fillStyle = theme.flame;
        ctx.beginPath(); ctx.ellipse(2 * p, -13 * p, 20 * p, 17 * p, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        if (hitFlash > 0.15) ctx.filter = 'brightness(2.4)';
        ctx.translate(0, stomp);

        ctx.fillStyle = outline;
        ctx.fillRect(-20 * p, (-12 + tailSway * 0.4) * p, 14 * p, 7 * p);
        ctx.fillRect(-25 * p, (-14 + tailSway * 0.8) * p, 7 * p, 5 * p);
        ctx.fillStyle = theme.body;
        ctx.fillRect(-19 * p, (-11 + tailSway * 0.4) * p, 13 * p, 5 * p);
        ctx.fillRect(-24 * p, (-13 + tailSway * 0.8) * p, 6 * p, 3 * p);
        ctx.fillStyle = theme.spike;
        ctx.fillRect(-22 * p, (-15 + tailSway * 0.8) * p, 3 * p, 2 * p);
        ctx.fillRect(-16 * p, (-13 + tailSway * 0.4) * p, 3 * p, 2 * p);
        ctx.fillRect(-11 * p, (-13 + tailSway * 0.3) * p, 3 * p, 2 * p);

        [(-5 + legMove * 0.4) * p, (2 - legMove * 0.4) * p].forEach(xx => {
            ctx.fillStyle = outline; ctx.fillRect(xx, -8 * p, 6 * p, 8 * p); ctx.fillRect(xx, -2 * p, 8 * p, 3 * p);
            ctx.fillStyle = theme.body; ctx.fillRect(xx + p, -7 * p, 4 * p, 6 * p);
            ctx.fillStyle = '#fff'; ctx.fillRect(xx + 6 * p, -1 * p, 2 * p, 1.5 * p);
        });

        ctx.fillStyle = outline; ctx.fillRect(-8 * p, -17 * p, 16 * p, 11 * p);
        ctx.fillStyle = theme.body; ctx.fillRect(-7 * p, -16 * p, 14 * p, 9 * p);
        ctx.fillStyle = theme.light; ctx.fillRect(-6 * p, -16 * p, 11 * p, 2 * p);
        ctx.fillStyle = theme.belly; ctx.fillRect(1 * p, -14 * p, 6 * p, 7 * p);
        ctx.fillStyle = theme.spike;
        ctx.fillRect(1 * p, -12 * p, 6 * p, p); ctx.fillRect(1 * p, -10 * p, 6 * p, p);
        ctx.fillRect(-6 * p, -19 * p, 3 * p, 3 * p); ctx.fillRect(-2 * p, -20 * p, 3 * p, 3 * p);

        ctx.fillStyle = outline; ctx.fillRect(6 * p, -12 * p, 5 * p, 3 * p);
        ctx.fillStyle = theme.body; ctx.fillRect(6 * p, -11.5 * p, 4 * p, 2 * p);
        ctx.fillStyle = '#fff'; ctx.fillRect(10 * p, -11 * p, 1.5 * p, 2 * p);

        const hx = 1 * p, hy = -26 * p;
        ctx.fillStyle = outline; ctx.fillRect(hx - 3 * p, hy, 17 * p, 9 * p);
        ctx.fillStyle = theme.body; ctx.fillRect(hx - 2 * p, hy + p, 15 * p, 7 * p);
        ctx.fillStyle = theme.light; ctx.fillRect(hx - 2 * p, hy + p, 13 * p, 2 * p);
        ctx.fillStyle = theme.spike; ctx.fillRect(hx - 2 * p, hy - 2 * p, 3 * p, 2 * p); ctx.fillRect(hx + 3 * p, hy - 2 * p, 3 * p, 2 * p);
        ctx.fillStyle = outline; ctx.fillRect(hx + 3 * p, hy + 2 * p, 4 * p, 3 * p);
        ctx.fillStyle = theme.eye; ctx.fillRect(hx + 4 * p, hy + 2.5 * p, 2.5 * p, 2 * p);
        ctx.fillStyle = '#fff';
        for (let t = 0; t < 4; t++) ctx.fillRect(hx + (3 + t * 2.8) * p, hy + 8 * p, 1.8 * p, 2 * p);
        const jy = hy + (8.5 + jawOpen * 0.7) * p;
        ctx.fillStyle = outline; ctx.fillRect(hx + p, jy, 12 * p, 4 * p);
        ctx.fillStyle = theme.body; ctx.fillRect(hx + 2 * p, jy + p, 10 * p, 2 * p);
        ctx.fillStyle = '#fff';
        for (let t = 0; t < 3; t++) ctx.fillRect(hx + (4 + t * 3) * p, jy - p, 1.6 * p, 1.6 * p);
        if (jawOpen >= 2) { ctx.fillStyle = theme.flame; ctx.fillRect(hx + 2 * p, hy + 8 * p, 11 * p, jawOpen * 0.9 * p); }
        ctx.filter = 'none';
    }
};

/* ==================== 主遊戲引擎 ==================== */
class DinoAcademyGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        // 邏輯座標 480×300，內部 2× HD 畫素 (960×600)！文字與光影超銳利
        this.W = 480;
        this.H = 300;
        this.dpr = 2;

        this.cg = new CrazyGamesBridge();
        this.audio = new PixelAudio();

        this.appState = 'title'; // 'title' | 'gacha' | 'playing'
        this.scene = 'room';     // 'room' | 'gym' | 'pvp'（已移除刷怪模式）

        this.playerName = '訓育員';
        this.charId = 'dino';
        this.drawnCharId = null;
        this.rerollsLeft = 2;
        this.gachaSpinning = false;
        this.pvpDiff = 'hard';

        this.day = 1;
        this.dayTimer = 0;
        this.dayLength = 24;
        this.fedToday = false;
        this.daysUnfed = 0;
        this.isRunaway = false;
        this.isSleeping = false;
        this.sleepTimer = 0;
        this.suitVariant = 0;

        this.stats = { hunger: 82, happy: 84, energy: 95, level: 1, exp: 0, upgradePoints: 0 };
        this.coins = 1200;
        this.statLevels = { atk: 1, hp: 1, spd: 1, chg: 1, app: 1, crit: 1 };
        this.skillLevels = { atk: 1, dash: 1, ranged: 1, shield: 1, slam: 1, rex: 1 };
        this.records = { wins: 0, runaways: 0, brawls: 0, refuses: 0, punches: 0 };

        this.teacherOut = { active: false, timer: 0, cooldown: 20, reason: '' };

        this.hero = {
            x: 220, y: 220, targetX: 220, dir: 1,
            state: 'idle', stateTimer: 0, actionDur: 0.4,
            squashX: 1, squashY: 1, hitFlash: 0,
            speech: '', speechTimer: 0, blinkTimer: 2.5, blinking: false,
            shieldHp: 0, shieldTimer: 0,
            isTransformed: false, transformTimer: 0, transformMax: 8.0,
            dashStartX: 220, dashTargetX: 220,
            aiWalkTimer: 2.4
        };

        // 【修復重點】開局能量必為 0%，必須命中或主動蓄力至 100% 才能變身暴龍！
        this.superCharge = 0;
        this.holdingCharge = false;
        this.chargeKeyDown = false;
        this.cooldowns = { atk: 0, dash: 0, ranged: 0, shield: 0, slam: 0, entertain: 0 };

        this.roomBall = { active: false, x: 240, y: 120, vx: 115, vy: -155, r: 10, rot: 0, kickCd: 0, kicks: 0, maxKicks: 5 };
        this.bag = { x: 356, angle: 0, vel: 0, flash: 0 };

        this.pvp = {
            active: false, opponentId: 'teacher', opponentName: '表意老師 AI',
            myHp: 120, myMaxHp: 120, enHp: 120, enMaxHp: 120,
            enX: 355, enY: 224, enDir: -1,
            enState: 'idle', enStateTimer: 0, enHitFlash: 0, enActionDur: 0.35,
            enCharge: 0, enTransformed: false, enTransformTimer: 0,
            enAiTimer: 1.0, roomCode: '', role: 'bot', diff: 'hard'
        };
        this.pvpChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('dino_academy_pvp_v2') : null;

        // 背景漂浮光塵粒子
        this.motes = Array.from({ length: 24 }, () => ({
            x: Math.random() * 480, y: Math.random() * 260,
            s: 0.8 + Math.random() * 1.8, v: 6 + Math.random() * 12,
            p: Math.random() * Math.PI * 2
        }));

        this.projectiles = [];
        this.particles = [];
        this.popups = [];
        this.slashes = [];
        this.afterimages = [];
        this.shockwaves = [];
        this.screenShake = 0;
        this.hitstopTimer = 0;
        this.combo = 0;
        this.comboTimer = 0;
        this.flashAlpha = 0;
        this.flashColor = '#ffd166';

        this.keys = {};
        this.joy = { moveId: null, moveActive: false, dx: 0, dy: 0, atkId: null, atkActive: false, aimX: 1, aimY: 0, holdTime: 0, superHoldNeed: 0.45 };

        this.time = 0;
        this.lastFrame = 0;
        this.statDecayTimer = 0;
        this.upgradeTab = 'stats';
        this.clickCombo = 0;
        this.clickReset = 0;
        this.paused = false;

        this.cg.init();
        this.bindInputs();
        this.bindPvpChannel();
        this.checkExistingSave();
        this.renderTitleAndPreviews();
        this.loop(0);
    }

    /* ==================== 存檔 / 讀檔 ==================== */
    saveGame(showMsg = false) {
        try {
            localStorage.setItem(SAVE_KEY, JSON.stringify({
                playerName: this.playerName, charId: this.charId,
                day: this.day, fedToday: this.fedToday, daysUnfed: this.daysUnfed,
                isRunaway: this.isRunaway, suitVariant: this.suitVariant,
                stats: this.stats, coins: this.coins,
                statLevels: this.statLevels, skillLevels: this.skillLevels,
                records: this.records
            }));
            if (showMsg) this.showToast('💾 進度已儲存！');
        } catch (_) {}
    }

    checkExistingSave() {
        try {
            const raw = localStorage.getItem(SAVE_KEY);
            if (!raw) return;
            const data = JSON.parse(raw);
            if (data && data.charId && CHARACTERS[data.charId]) {
                document.getElementById('btn-continue-save').classList.remove('hidden');
                const meta = document.getElementById('continue-meta');
                meta.classList.remove('hidden');
                meta.textContent = `存檔：${data.playerName || '玩家'} · ${CHARACTERS[data.charId].name} Lv.${data.stats?.level || 1} · 第 ${data.day || 1} 天 · 💰${data.coins || 0}`;
                const inp = document.getElementById('player-name-input');
                if (inp && data.playerName) inp.value = data.playerName;
            }
        } catch (_) {}
    }

    continueSavedGame() {
        try {
            const data = JSON.parse(localStorage.getItem(SAVE_KEY));
            if (!data || !CHARACTERS[data.charId]) return;
            this.audio.unlock();
            this.audio.playHappy();
            this.playerName = data.playerName || '訓育員';
            this.charId = data.charId;
            this.day = data.day || 1;
            this.fedToday = !!data.fedToday;
            this.daysUnfed = data.daysUnfed || 0;
            this.isRunaway = !!data.isRunaway;
            this.suitVariant = data.suitVariant || 0;
            this.stats = Object.assign({ hunger: 80, happy: 80, energy: 90, level: 1, exp: 0, upgradePoints: 0 }, data.stats);
            this.coins = typeof data.coins === 'number' ? data.coins : 1200;
            this.statLevels = Object.assign({ atk: 1, hp: 1, spd: 1, chg: 1, app: 1, crit: 1 }, data.statLevels);
            this.skillLevels = Object.assign({ atk: 1, dash: 1, ranged: 1, shield: 1, slam: 1, rex: 1 }, data.skillLevels);
            this.records = Object.assign({ wins: 0, runaways: 0, brawls: 0, refuses: 0, punches: 0 }, data.records);
            this.enterGameplay();
            this.showToast(`歡迎回來，${this.playerName}！繼續與${CHARACTERS[this.charId].name}一起變強！`);
        } catch (_) {
            this.showToast('讀取存檔失敗，請開始新遊戲。');
        }
    }

    /* ==================== 開始畫面 & 抽角色 ==================== */
    fillRandomName() {
        this.audio.playClick();
        document.getElementById('player-name-input').value = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
        document.getElementById('name-error').textContent = '';
    }

    startNewGameFlow() {
        this.audio.unlock();
        const inp = document.getElementById('player-name-input');
        const val = (inp.value || '').trim();
        if (!val) {
            document.getElementById('name-error').textContent = '⚠️ 請先輸入玩家姓名才能抽角色喔！';
            inp.focus();
            this.audio.playRefuse();
            return;
        }
        document.getElementById('name-error').textContent = '';
        this.playerName = val;
        this.audio.playClick();
        this.rerollsLeft = 2;
        this.drawnCharId = null;

        document.getElementById('title-screen').classList.add('hidden');
        document.getElementById('gacha-screen').classList.remove('hidden');
        document.getElementById('gacha-player-greet').textContent = `訓育員：${this.playerName}`;
        document.getElementById('gacha-tickets-badge').textContent = `免費重抽：${this.rerollsLeft} 次`;
        document.getElementById('gacha-slots-row').classList.remove('hidden');
        document.getElementById('gacha-reveal-box').classList.add('hidden');
        document.getElementById('gacha-pull-btn').classList.remove('hidden');
        document.getElementById('gacha-confirm-btn').classList.add('hidden');
        document.getElementById('gacha-reroll-btn').classList.add('hidden');
        this.appState = 'gacha';
    }

    runGachaPull(isReroll = false) {
        if (this.gachaSpinning) return;
        if (isReroll) {
            if (this.rerollsLeft <= 0) return;
            this.rerollsLeft -= 1;
        }
        this.audio.unlock();
        this.gachaSpinning = true;
        document.getElementById('gacha-tickets-badge').textContent = `免費重抽：${this.rerollsLeft} 次`;
        document.getElementById('gacha-pull-btn').classList.add('hidden');
        document.getElementById('gacha-confirm-btn').classList.add('hidden');
        document.getElementById('gacha-reroll-btn').classList.add('hidden');
        document.getElementById('gacha-reveal-box').classList.add('hidden');
        document.getElementById('gacha-slots-row').classList.remove('hidden');

        const ids = ['dino', 'teacher', 'chuuni'];
        const slots = ids.map(id => document.querySelector(`.gacha-mini-slot[data-cid="${id}"]`));
        const pool = isReroll && this.drawnCharId ? ids.filter(id => id !== this.drawnCharId) : ids;
        const targetId = pool[Math.floor(Math.random() * pool.length)];

        let step = 0;
        const totalSteps = 16 + ids.indexOf(targetId);
        const tickLoop = () => {
            slots.forEach(s => s.classList.remove('active'));
            const activeIdx = step % 3;
            slots[activeIdx].classList.add('active');
            this.audio.playTick();
            if (step >= totalSteps) {
                this.gachaSpinning = false;
                this.drawnCharId = ids[activeIdx];
                setTimeout(() => this.showGachaReveal(this.drawnCharId), 260);
                return;
            }
            step++;
            setTimeout(tickLoop, step > totalSteps - 5 ? 140 + (step - (totalSteps - 5)) * 55 : 75);
        };
        tickLoop();
    }

    showGachaReveal(cid) {
        const cfg = CHARACTERS[cid];
        this.audio.playGachaWin();
        this.cg.happytime();
        document.getElementById('gacha-slots-row').classList.add('hidden');
        document.getElementById('gacha-reveal-box').classList.remove('hidden');
        document.getElementById('reveal-rarity').textContent = cfg.rarity;
        document.getElementById('reveal-name').textContent = cfg.name;
        document.getElementById('reveal-title').textContent = cfg.title;
        document.getElementById('reveal-trait').textContent = `特性：${cfg.traitDesc}`;
        document.getElementById('reveal-bars').innerHTML = cfg.bars.map(b => `
            <div class="rb-row"><span>${b.label}</span><div class="rb-track"><div class="rb-fill" style="width:${b.val}%"></div></div></div>
        `).join('');
        document.getElementById('gacha-confirm-btn').classList.remove('hidden');
        if (this.rerollsLeft > 0) {
            document.getElementById('reroll-left').textContent = this.rerollsLeft;
            document.getElementById('gacha-reroll-btn').classList.remove('hidden');
        }
    }

    confirmDrawnCharacter() {
        if (!this.drawnCharId) return;
        this.audio.playLevelUp();
        this.charId = this.drawnCharId;
        this.day = 1; this.dayTimer = 0; this.fedToday = false; this.daysUnfed = 0;
        this.isRunaway = false; this.isSleeping = false; this.suitVariant = 0;
        this.teacherOut = { active: false, timer: 0, cooldown: 18, reason: '' };
        this.stats = { hunger: 82, happy: 84, energy: 95, level: 1, exp: 0, upgradePoints: 1 };
        this.coins = 1200;
        this.statLevels = { atk: 1, hp: 1, spd: 1, chg: 1, app: 1, crit: 1 };
        this.skillLevels = { atk: 1, dash: 1, ranged: 1, shield: 1, slam: 1, rex: 1 };
        this.records = { wins: 0, runaways: 0, brawls: 0, refuses: 0, punches: 0 };
        this.saveGame(false);
        document.getElementById('gacha-screen').classList.add('hidden');
        this.enterGameplay();
        this.showToast(`🎉 獲得【${CHARACTERS[this.charId].name}】！贈送 1 點免費升級點數！`);
    }

    enterGameplay() {
        this.appState = 'playing';
        document.getElementById('title-screen').classList.add('hidden');
        document.getElementById('gacha-screen').classList.add('hidden');
        document.getElementById('hud-top').classList.remove('hidden');
        this.audio.startBgm();
        this.cg.gameplayStart();
        this.switchScene('room', true);
        this.updateHUD();
        this.updateSkillLabels();
        this.renderRunawayState();
    }

    returnToTitleOrRedraw() {
        this.closeMenuHub();
        this.cg.gameplayStop();
        this.appState = 'title';
        ['hud-top', 'room-bottom-bar', 'combat-hud', 'arrow-prev', 'arrow-next', 'event-banner', 'runaway-overlay'].forEach(id => {
            document.getElementById(id).classList.add('hidden');
        });
        document.getElementById('title-screen').classList.remove('hidden');
        this.checkExistingSave();
    }

    /* ==================== 屬性計算 ==================== */
    getChar() { return CHARACTERS[this.charId] || CHARACTERS.dino; }
    getMaxHp() { return this.getChar().baseHp + (this.stats.level - 1) * 18 + (this.statLevels.hp - 1) * 25; }
    getBaseAtk() {
        const atk = this.getChar().baseAtk + (this.stats.level - 1) * 3 + (this.statLevels.atk - 1) * 4;
        return Math.round(atk * (1 + (this.skillLevels.atk - 1) * 0.16));
    }
    getMoveSpeed() {
        return 132 * this.getChar().speedMult * (1 + (this.statLevels.spd - 1) * 0.06) * (this.hero.isTransformed ? 1.25 : 1);
    }
    getChargeMult() { return 1 + (this.statLevels.chg - 1) * 0.16; }
    getCritChance() { return Math.min(0.85, this.getChar().baseCrit + (this.statLevels.crit - 1) * 0.04); }
    getCritMult()   { return (this.charId === 'chuuni' ? 1.85 : 1.6) + (this.statLevels.crit - 1) * 0.12; }
    getRefuseChance() {
        const base = this.getChar().refuseBase;
        const appBonus = (this.statLevels.app - 1) * 0.07;
        const moodAdj = this.stats.happy < 40 ? 0.14 : (this.stats.happy > 80 ? -0.06 : 0);
        return clamp(base - appBonus + moodAdj, 0.05, 0.88);
    }
    getTransformDuration() { return 8.0 + (this.skillLevels.rex - 1) * 1.0; }
    getPowerScore() { return Math.round(this.getBaseAtk() * 6 + this.getMaxHp() * 1.2 + this.getCritChance() * 200 + (this.skillLevels.rex - 1) * 30); }
    getStatPreviewText(id) {
        const lv = this.statLevels[id];
        if (id === 'atk')  return `目前 ${this.getBaseAtk()} → ${this.getBaseAtk() + 4}`;
        if (id === 'hp')   return `目前 ${this.getMaxHp()} → ${this.getMaxHp() + 25}`;
        if (id === 'spd')  return `移速 +${(lv - 1) * 6}% → +${lv * 6}%`;
        if (id === 'chg')  return `蓄力 +${(lv - 1) * 16}% → +${lv * 16}%`;
        if (id === 'app')  return `拒食 ${Math.round(this.getRefuseChance() * 100)}% → ${Math.max(5, Math.round((this.getRefuseChance() - 0.07) * 100))}%`;
        if (id === 'crit') return `暴擊 ${Math.round(this.getCritChance() * 100)}% → ${Math.min(85, Math.round((this.getCritChance() + 0.04) * 100))}%`;
        return '';
    }

    rollDamage(base, isRexBoost = true) {
        let d = base;
        if (isRexBoost && this.hero.isTransformed) d *= 1.6 * (1 + (this.skillLevels.rex - 1) * 0.12);
        const isCrit = Math.random() < this.getCritChance();
        if (isCrit) d *= this.getCritMult();
        return { dmg: Math.max(1, Math.round(d)), isCrit };
    }

    /* ==================== 場景切換（僅 房間 / 練習室 / 單挑競技場） ==================== */
    switchScene(target, skipFade = false) {
        if (target !== 'room' && target !== 'gym' && target !== 'pvp') target = 'room';
        if (this.isSleeping && target !== 'room') { this.showToast('正在睡覺中喔，先按「起床」叫醒他吧！'); return; }
        if (this.isRunaway && target !== 'room')  { this.showToast('暴龍男孩翹家了！先找他回來再出門！'); return; }
        if (this.teacherOut.active && target !== 'pvp' && target !== 'room') { this.showToast('表意老師外出打架中！'); return; }

        const apply = () => {
            this.scene = target;
            this.resetJoysticks();
            this.holdingCharge = false;
            this.projectiles = []; this.slashes = []; this.shockwaves = []; this.afterimages = [];
            this.combo = 0;

            const isCombat = target === 'pvp' || target === 'gym';
            const showArrows = target === 'room' || target === 'gym';
            document.getElementById('room-bottom-bar').classList.toggle('hidden', isCombat);
            document.getElementById('combat-hud').classList.toggle('hidden', !isCombat);
            document.getElementById('gym-back-btn').classList.toggle('hidden', target !== 'gym');
            document.getElementById('arrow-prev').classList.toggle('hidden', !showArrows);
            document.getElementById('arrow-next').classList.toggle('hidden', !showArrows);

            this.audio.setBgmMode(isCombat ? 'combat' : 'room');
            this.hero.shieldHp = 0; this.hero.shieldTimer = 0;
            this.hero.state = 'idle'; this.hero.stateTimer = 0;
            this.hero.squashX = 1; this.hero.squashY = 1;

            if (target === 'room') {
                this.hero.x = 220; this.hero.y = 220; this.hero.targetX = 220; this.hero.dir = 1;
                this.hero.isTransformed = false; this.roomBall.active = false; this.pvp.active = false;
                document.getElementById('slot3-ico').textContent = '🎮';
                document.getElementById('slot3-txt').textContent = '娛樂';
                document.getElementById('slot4-ico').textContent = this.charId === 'dino' ? '🧥' : '✨';
                document.getElementById('slot4-txt').textContent = this.charId === 'dino' ? '換裝' : '互動';
                this.showToast(`回到溫馨房間 🏠`);
            } else if (target === 'gym') {
                this.hero.x = 200; this.hero.y = 224; this.hero.dir = 1;
                this.hero.isTransformed = false; this.pvp.active = false;
                this.showToast('🥊 特訓練習室！擊打沙包可賺取金幣與經驗，還能測試變身暴龍！');
            } else if (target === 'pvp') {
                this.hero.x = 122; this.hero.y = 224; this.hero.dir = 1;
                this.hero.isTransformed = false;
                // 【核心修復】每場單挑開始時，大招能量強制歸 0%！
                this.superCharge = 0;
                this.updateChargeUI();
            }
            this.updateSkillLabels();
            this.updateHUD();
        };

        if (skipFade) { apply(); return; }
        const fade = document.getElementById('scene-fade');
        fade.classList.add('active');
        setTimeout(() => { apply(); setTimeout(() => fade.classList.remove('active'), 40); }, 180);
    }

    cycleScene(delta) {
        this.audio.playClick();
        const order = ['room', 'gym'];
        this.switchScene(order[(order.indexOf(this.scene) + delta + order.length) % order.length]);
    }

    /* ==================== 選單中心 & 升級中心 ==================== */
    openMenuHub() {
        this.audio.playClick();
        this.paused = true;
        const c = this.getChar();
        document.getElementById('mh-player-tag').textContent = `訓育員：${this.playerName}`;
        document.getElementById('mh-day-tag').textContent = `第 ${this.day} 天`;
        document.getElementById('mh-char-name').textContent = `${c.name} Lv.${this.stats.level}`;
        document.getElementById('mh-char-trait').textContent = `特性：${c.traitShort}`;
        document.getElementById('mh-coin-sub').textContent = `金幣：${this.coins} ｜ 戰力：${this.getPowerScore()}`;

        const extra = this.charId === 'dino'
            ? `未餵 ${this.daysUnfed}/3 天`
            : (this.charId === 'teacher' ? `外出 ${this.records.brawls} 次` : `拒食 ${this.records.refuses} 次`);

        document.getElementById('mh-quick-stats').innerHTML = `
            <div class="mh-qstat">⚔️ 攻 ${this.getBaseAtk()}</div>
            <div class="mh-qstat">❤️ 血 ${this.getMaxHp()}</div>
            <div class="mh-qstat">🏆 勝 ${this.records.wins}</div>
            <div class="mh-qstat">${extra}</div>
        `;
        document.getElementById('mh-card-room')?.classList.toggle('active', this.scene === 'room');
        document.getElementById('mh-card-gym')?.classList.toggle('active', this.scene === 'gym');
        document.getElementById('mh-card-pvp')?.classList.toggle('active', this.scene === 'pvp');
        this.updateSoundButtons();
        document.getElementById('menu-hub-overlay').classList.remove('hidden');
    }

    closeMenuHub() { this.paused = false; document.getElementById('menu-hub-overlay').classList.add('hidden'); }
    goFromMenu(dest) { this.closeMenuHub(); if (dest === 'lobby') this.openLobbyModal(); else this.switchScene(dest); }

    openUpgradeCenter(tab = 'stats') {
        this.audio.playClick();
        this.closeMenuHub();
        document.getElementById('result-modal').classList.add('hidden');
        this.paused = true;
        this.upgradeTab = tab;
        this.renderUpgradeCenter();
        document.getElementById('upgrade-overlay').classList.remove('hidden');
    }
    closeUpgradeCenter() {
        this.paused = false;
        document.getElementById('upgrade-overlay').classList.add('hidden');
        this.updateHUD();
        this.saveGame(false);
    }
    switchUpgradeTab(tab) { this.audio.playClick(); this.upgradeTab = tab; this.renderUpgradeCenter(); }

    getStatCost(id)  { const c = STAT_UPGRADE_CFG.find(s => s.id === id); return c.baseCost + (this.statLevels[id] - 1) * c.step; }
    getSkillCost(id) { const c = SKILL_UPGRADE_CFG.find(s => s.id === id); return c.baseCost + (this.skillLevels[id] - 1) * c.step; }

    renderUpgradeCenter() {
        document.getElementById('upg-coins').textContent = this.coins;
        document.getElementById('upg-free-pts').textContent = this.stats.upgradePoints || 0;
        document.getElementById('upg-power-summary').textContent = `總戰力：${this.getPowerScore()}`;
        document.getElementById('upg-tab-stats').classList.toggle('active', this.upgradeTab === 'stats');
        document.getElementById('upg-tab-skills').classList.toggle('active', this.upgradeTab === 'skills');

        const grid = document.getElementById('upg-grid');
        grid.innerHTML = '';
        const list = this.upgradeTab === 'stats' ? STAT_UPGRADE_CFG : SKILL_UPGRADE_CFG;
        const c = this.getChar();

        list.forEach(item => {
            const isStat = this.upgradeTab === 'stats';
            const lv = isStat ? this.statLevels[item.id] : this.skillLevels[item.id];
            const cost = isStat ? this.getStatCost(item.id) : this.getSkillCost(item.id);
            const useFree = isStat && (this.stats.upgradePoints || 0) > 0;
            const canBuy = useFree || this.coins >= cost;
            const name = !isStat && c.skills[item.id] ? c.skills[item.id].name : item.name;
            const icon = !isStat && c.skills[item.id] ? c.skills[item.id].icon : item.icon;
            const sub = isStat ? this.getStatPreviewText(item.id) : item.desc;

            const card = document.createElement('button');
            card.className = `upg-card ${item.color}`;
            card.innerHTML = `
                <div class="uc-top"><span class="uc-ico">${icon}</span><span class="uc-lv">Lv.${lv}</span></div>
                <div class="uc-name">${name}</div>
                <div class="uc-desc">${sub}</div>
                <div class="uc-cost ${useFree ? 'free-pt' : (canBuy ? 'can-buy' : '')}">
                    ${useFree ? '★ 使用 1 免費點數' : `💰 ${cost} 金幣`}
                </div>
            `;
            card.onclick = () => isStat ? this.buyStatUpgrade(item.id) : this.buySkillUpgrade(item.id);
            grid.appendChild(card);
        });
    }

    buyStatUpgrade(id) {
        const cfg = STAT_UPGRADE_CFG.find(s => s.id === id);
        if ((this.stats.upgradePoints || 0) > 0) this.stats.upgradePoints -= 1;
        else {
            const cost = this.getStatCost(id);
            if (this.coins < cost) {
                this.audio.playRefuse();
                document.getElementById('upg-hint-bar').textContent = `💰 金幣不足（需 ${cost}G）！去練習室打沙包或單挑賺金幣吧！`;
                return;
            }
            this.coins -= cost;
        }
        this.statLevels[id] += 1;
        this.audio.playLevelUp();
        document.getElementById('upg-hint-bar').textContent = `✨ 【${cfg.name}】升至 Lv.${this.statLevels[id]}！`;
        this.renderUpgradeCenter(); this.updateHUD(); this.saveGame(false);
    }

    buySkillUpgrade(id) {
        const cfg = SKILL_UPGRADE_CFG.find(s => s.id === id);
        const cost = this.getSkillCost(id);
        if (this.coins < cost) {
            this.audio.playRefuse();
            document.getElementById('upg-hint-bar').textContent = `💰 金幣不足（需 ${cost}G）！`;
            return;
        }
        this.coins -= cost;
        this.skillLevels[id] += 1;
        this.audio.playLevelUp();
        document.getElementById('upg-hint-bar').textContent = `🔥 【${cfg.name}】升至 Lv.${this.skillLevels[id]}！`;
        this.renderUpgradeCenter(); this.updateHUD(); this.saveGame(false);
    }

    openLevelUpModal() {
        document.getElementById('lu-title').textContent = `恭喜升至 Lv.${this.stats.level}！`;
        document.getElementById('lu-subtitle').innerHTML = `獲得 <strong>+1 免費升級點數</strong> 與 💰 180 金幣！（剩餘 ${this.stats.upgradePoints} 點）`;
        document.getElementById('levelup-modal').classList.remove('hidden');
        this.cg.happytime();
    }
    closeLevelUpModal() { document.getElementById('levelup-modal').classList.add('hidden'); this.updateHUD(); }
    quickUpgrade(statId) {
        if ((this.stats.upgradePoints || 0) <= 0) { this.closeLevelUpModal(); return; }
        this.stats.upgradePoints -= 1;
        this.statLevels[statId] += 1;
        this.audio.playLevelUp();
        const cfg = STAT_UPGRADE_CFG.find(s => s.id === statId);
        this.showToast(`⬆️ 【${cfg.name}】升至 Lv.${this.statLevels[statId]}！`);
        this.saveGame(false);
        if (this.stats.upgradePoints > 0) this.openLevelUpModal(); else this.closeLevelUpModal();
    }

    gainExp(amount) {
        this.stats.exp += amount;
        let leveled = false;
        while (this.stats.exp >= this.stats.level * 100) {
            this.stats.exp -= this.stats.level * 100;
            this.stats.level += 1;
            this.stats.upgradePoints += 1;
            this.coins += 180;
            leveled = true;
        }
        if (leveled) {
            this.audio.playLevelUp();
            this.spawnParticles(this.hero.x, this.hero.y - 38, '⭐', 10);
            this.openLevelUpModal();
        }
        this.updateHUD();
    }

    /* ==================== 養成互動 ==================== */
    feed() {
        if (this.isRunaway) { this.showToast('暴龍男孩翹家了！先找他回來！'); return; }
        if (this.teacherOut.active) { this.showToast('表意老師出去打架了，等她回來再吃！'); return; }
        if (this.isSleeping) { this.showToast('正在睡覺中，先叫醒他吧！'); return; }
        if (this.stats.hunger >= 99) { this.showToast('吃太飽啦！先去練習室運動吧！'); this.heroSay('飽了啦...'); return; }

        const c = this.getChar();
        const refuseRate = this.getRefuseChance();
        if (Math.random() < refuseRate) {
            this.records.refuses += 1;
            this.audio.playRefuse();
            this.setHeroState('refuse', 0.9);
            this.hero.squashX = 1.16; this.hero.squashY = 0.86;
            this.heroSay(c.quotes.refuse[Math.floor(Math.random() * c.quotes.refuse.length)], 2.0);
            this.spawnParticles(this.hero.x, this.hero.y - 34, '💢', 3);
            this.showToast(this.charId === 'chuuni'
                ? `中二男孩拒食發作！(拒食率 ${Math.round(refuseRate * 100)}%，升級「乖巧食慾」可改善)`
                : `${c.name} 挑食拒絕進食了！`);
            this.updateHUD(); return;
        }

        this.stats.hunger = clamp(this.stats.hunger + 26, 0, 100);
        this.stats.happy = clamp(this.stats.happy + (this.charId === 'chuuni' ? 8 : 6), 0, 100);
        this.fedToday = true; this.daysUnfed = 0;
        this.updateEventBanner();
        this.audio.playEat();
        this.setHeroState('happy', 1.1);
        this.hero.squashX = 1.18; this.hero.squashY = 0.84;
        this.heroSay(c.quotes.eat[Math.floor(Math.random() * c.quotes.eat.length)], 2.0);
        this.spawnParticles(this.hero.x, this.hero.y - 32, '🍗', 5);
        this.gainExp(14);
        this.showToast(`${c.name} 吃掉了美食！飽食 +26`);
        this.saveGame(false);
    }

    toggleSleep() {
        if (this.isRunaway || this.teacherOut.active) { this.showToast('角色不在房間裡喔！'); return; }
        this.isSleeping = !this.isSleeping;
        this.sleepTimer = 0;
        document.getElementById('sleep-icon').textContent = this.isSleeping ? '☀️' : '🛏️';
        document.getElementById('sleep-text').textContent = this.isSleeping ? '起床' : '睡覺';
        if (this.isSleeping) {
            if (this.scene !== 'room') this.switchScene('room', true);
            this.hero.x = 345; this.hero.y = 162; this.hero.dir = -1;
            this.roomBall.active = false;
            this.audio.tone(260, 0.25, 'triangle', 0.06, 0, 190);
            this.showToast('進入甜蜜夢鄉...精力快速恢復中 💤');
        } else {
            this.hero.x = 220; this.hero.y = 220; this.hero.dir = 1;
            this.hero.squashX = 0.85; this.hero.squashY = 1.18;
            this.audio.playHappy(); this.heroSay('早安！', 1.6);
            this.showToast('元氣滿滿起床啦！');
        }
    }

    handleSlot3() {
        if (this.isRunaway || this.teacherOut.active || this.isSleeping) { this.showToast('現在沒辦法玩喔！'); return; }
        if (this.cooldowns.entertain > 0) return;
        this.cooldowns.entertain = 1.8;
        this.stats.energy = Math.max(5, this.stats.energy - 7);
        this.stats.happy = Math.min(100, this.stats.happy + 14);
        const dir = this.hero.x < 240 ? 1 : -1;
        this.roomBall = { active: true, x: clamp(this.hero.x + dir * 42, 70, 410), y: 112, vx: dir * (110 + Math.random() * 55), vy: -165, r: 10, rot: 0, kickCd: 0.25, kicks: 0, maxKicks: 4 + Math.floor(Math.random() * 3) };
        this.setHeroState('play_ball', 4.5);
        this.heroSay(this.charId === 'teacher' ? '拿長槍挑球！' : (this.charId === 'chuuni' ? '...無聊的球體' : '踢球囉！'), 1.8);
        this.audio.playHappy(); this.gainExp(16); this.coins += 20;
        this.showToast('⚽ 丟出彩球玩耍！心情 +14、金幣 +20');
    }

    handleSlot4() {
        if (this.charId === 'dino') {
            this.suitVariant = (this.suitVariant + 1) % 3;
            const names = ['翠綠暴龍裝', '烈焰赤紅裝', '深海湛藍裝'];
            this.audio.playHappy();
            this.hero.squashX = 0.84; this.hero.squashY = 1.18;
            this.spawnParticles(this.hero.x, this.hero.y - 34, '✨', 7);
            this.showToast(`🧥 換上【${names[this.suitVariant]}】！`);
        } else {
            this.interactHero();
        }
    }

    interactHero() {
        if (this.isSleeping || this.isRunaway || this.teacherOut.active) return;
        const c = this.getChar();
        this.clickCombo = (this.clickCombo % 3) + 1;
        this.clickReset = 4.5;
        this.hero.squashX = 1.18; this.hero.squashY = 0.82;
        if (this.clickCombo === 1) {
            this.hero.dir *= -1;
            this.heroSay(c.quotes.poke1[Math.floor(Math.random() * c.quotes.poke1.length)], 1.6);
            this.audio.playClick();
        } else if (this.clickCombo === 2) {
            this.heroSay(c.quotes.poke2[Math.floor(Math.random() * c.quotes.poke2.length)], 1.8);
            this.audio.playRefuse();
            this.spawnParticles(this.hero.x, this.hero.y - 36, '💢', 2);
        } else {
            this.setHeroState('punch', 0.55);
            this.heroSay(c.quotes.poke3[Math.floor(Math.random() * c.quotes.poke3.length)], 1.8);
            this.audio.playRoar(); this.screenShake = 6;
            this.spawnParticles(this.hero.x, this.hero.y - 30, '💥', 7);
            this.stats.happy = Math.min(100, this.stats.happy + 4);
        }
    }

    heroSay(text, dur = 1.8) { this.hero.speech = text; this.hero.speechTimer = dur; }

    /* ---- 翹家與外出打架系統 ---- */
    renderRunawayState() { document.getElementById('runaway-overlay').classList.toggle('hidden', !this.isRunaway); this.updateEventBanner(); }
    triggerRunaway() { this.isRunaway = true; this.records.runaways += 1; this.roomBall.active = false; this.audio.playFail(); this.renderRunawayState(); this.saveGame(false); }
    recallRunaway(freeMethod) {
        if (!freeMethod) {
            if (this.coins < 150) { this.audio.playRefuse(); this.showToast('金幣不足 150！請用免費尋人啟事找回！'); return; }
            this.coins -= 150;
            this.stats.hunger = Math.min(100, this.stats.hunger + 45);
            this.stats.happy = Math.min(100, this.stats.happy + 25);
            this.heroSay('炸雞好香！原諒你了！', 2.2);
            this.showToast('🍗 用炸雞成功誘捕暴龍男孩回家！');
        } else {
            this.stats.hunger = Math.min(100, this.stats.hunger + 25);
            this.stats.happy = Math.max(20, this.stats.happy - 8);
            this.heroSay('...哼，這次先回來。', 2.2);
            this.showToast('📢 尋人啟事找回暴龍男孩了！');
        }
        this.isRunaway = false; this.daysUnfed = 0; this.fedToday = true;
        this.audio.playHappy(); this.renderRunawayState(); this.updateHUD(); this.saveGame(false);
    }

    triggerTeacherBrawlTrip() {
        if (this.scene !== 'room' || this.isSleeping || this.teacherOut.active) return;
        const c = this.getChar();
        const line = c.quotes.brawlOut[Math.floor(Math.random() * c.quotes.brawlOut.length)];
        this.teacherOut = { active: true, timer: 14, cooldown: 32, reason: line };
        this.records.brawls += 1; this.audio.playRoar();
        this.showToast(`🔱 ${line}`); this.updateEventBanner();
    }
    finishTeacherBrawlTrip() {
        this.teacherOut.active = false;
        this.teacherOut.cooldown = 26 + Math.random() * 14;
        if (Math.random() < 0.72) {
            const reward = 220 + Math.floor(Math.random() * 180);
            this.coins += reward; this.gainExp(40);
            this.audio.playHappy(); this.heroSay(`贏啦！帶回 ${reward}G！`, 2.5);
            this.showToast(`🏆 表意老師凱旋歸來！帶回 💰${reward} 金幣！`);
        } else {
            this.stats.energy = Math.max(10, this.stats.energy - 18);
            this.stats.happy = Math.max(15, this.stats.happy - 6);
            this.audio.playRefuse(); this.heroSay('對面叫了三個幫手！', 2.5);
            this.showToast('🩹 表意老師掛彩回來了！');
        }
        this.updateEventBanner(); this.updateHUD(); this.saveGame(false);
    }

    updateEventBanner() {
        const b = document.getElementById('event-banner');
        const ico = document.getElementById('event-banner-icon');
        const txt = document.getElementById('event-banner-text');
        const btn = document.getElementById('event-banner-btn');
        if (this.teacherOut.active) {
            b.classList.remove('hidden'); b.classList.add('info');
            ico.textContent = '🔱';
            txt.textContent = `表意老師外出單挑中！(${Math.ceil(this.teacherOut.timer)}s 後歸來)`;
            btn.textContent = '衝去助陣!'; btn.classList.remove('hidden');
        } else if (this.charId === 'dino' && !this.isRunaway && this.daysUnfed >= 1) {
            b.classList.remove('hidden', 'info');
            ico.textContent = this.daysUnfed >= 2 ? '🚨' : '⚠️';
            txt.textContent = this.daysUnfed >= 2 ? `緊急！已連續 ${this.daysUnfed} 天沒餵食，再不餵明天翹家！` : `提醒：暴龍男孩已經 1 天沒吃東西囉！`;
            btn.textContent = '立刻餵食'; btn.classList.remove('hidden');
        } else { b.classList.add('hidden'); }
    }

    handleEventBannerAction() {
        if (this.teacherOut.active) {
            this.teacherOut.active = false; this.updateEventBanner();
            const foes = ['dino', 'chuuni', 'teacher'];
            this.startPvPBrawl(foes[Math.floor(Math.random() * foes.length)]);
        } else if (this.charId === 'dino' && this.daysUnfed >= 1) { this.feed(); }
    }

    /* ==================== 單挑競技場大廳 ==================== */
    setPvpDifficulty(d) {
        this.audio.playClick();
        this.pvpDiff = d;
        ['normal', 'hard', 'hell'].forEach(k => document.getElementById(`diff-${k}`)?.classList.toggle('active', k === d));
    }
    openLobbyModal() {
        this.audio.playClick();
        this.paused = true;
        document.getElementById('lobby-modal').classList.remove('hidden');
        ['dino', 'teacher', 'chuuni'].forEach(id => this.renderPortrait(`opp-cv-${id}`, id, 1.05));
    }
    closeLobbyModal() { this.paused = false; document.getElementById('lobby-modal').classList.add('hidden'); }

    startPvPBrawl(opponentId = 'teacher', isLocalRoom = false, role = 'bot', roomCode = '') {
        this.closeLobbyModal();
        document.getElementById('result-modal').classList.add('hidden');
        const opp = CHARACTERS[opponentId] || CHARACTERS.teacher;
        const dc = DIFF_CONFIG[this.pvpDiff] || DIFF_CONFIG.hard;
        const myMax = this.getMaxHp();
        const enMax = Math.round((opp.baseHp + (this.stats.level - 1) * 20 + 20) * (isLocalRoom ? 1 : dc.hpMult));

        this.pvp = {
            active: true, opponentId,
            opponentName: isLocalRoom ? (role === 'host' ? '好友 2P' : '房主 1P') : `${opp.name} (${dc.label})`,
            myHp: myMax, myMaxHp: myMax, enHp: enMax, enMaxHp: enMax,
            enX: 355, enY: 224, enDir: -1,
            enState: 'idle', enStateTimer: 0, enHitFlash: 0, enActionDur: 0.35,
            enCharge: 0, enTransformed: false, enTransformTimer: 0,
            enAiTimer: 1.0 * dc.aiSpeed, roomCode, role, diff: this.pvpDiff
        };
        this.switchScene('pvp', true);
        this.superCharge = 0; // 【修復】確定開局能量 0%！
        this.updateChargeUI();
        this.showToast(`⚔️ 單挑開始！對手：${this.pvp.opponentName}`);
    }

    rematchPvP() { document.getElementById('result-modal').classList.add('hidden'); this.startPvPBrawl(this.pvp.opponentId); }
    exitResultToRoom() { document.getElementById('result-modal').classList.add('hidden'); this.switchScene('room'); }

    bindPvpChannel() {
        if (!this.pvpChannel) return;
        this.pvpChannel.onmessage = (e) => {
            const m = e.data;
            if (!m || !this.pvp.roomCode || m.roomCode !== this.pvp.roomCode) return;
            if (m.type === 'JOIN' && this.pvp.role === 'host') {
                this.pvpChannel.postMessage({ type: 'ACCEPT', roomCode: this.pvp.roomCode, charId: this.charId });
                this.startPvPBrawl(m.charId || 'dino', true, 'host', this.pvp.roomCode);
            } else if (m.type === 'ACCEPT' && this.pvp.role === 'guest') {
                this.startPvPBrawl(m.charId || 'dino', true, 'guest', this.pvp.roomCode);
            } else if (m.type === 'HIT' && this.scene === 'pvp' && this.pvp.active) {
                this.applyDamageToPlayer(m.dmg, m.fromX);
            }
        };
    }
    createLocalRoom() {
        const code = Math.random().toString(36).slice(2, 6).toUpperCase();
        this.pvp.roomCode = code; this.pvp.role = 'host';
        document.getElementById('room-status-box').classList.remove('hidden');
        document.getElementById('room-code-display').textContent = code;
        document.getElementById('room-status-text').textContent = '等待另一分頁輸入代碼加入...';
        this.audio.playClick();
    }
    joinLocalRoom() {
        const code = (document.getElementById('join-room-input').value || '').trim().toUpperCase();
        if (code.length < 4) { this.showToast('請輸入 4 碼房號！'); return; }
        this.pvp.roomCode = code; this.pvp.role = 'guest';
        this.pvpChannel?.postMessage({ type: 'JOIN', roomCode: code, charId: this.charId });
        this.showToast(`嘗試加入房間 ${code}...`);
    }

    /* ==================== 戰鬥技能 & 大招【變身暴龍】 ==================== */
    updateSkillLabels() {
        const sk = this.getChar().skills;
        const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
        if (this.hero.isTransformed) {
            set('sk-dash-name', '狂龍撞'); set('sk-ranged-name', '火吐息');
            set('sk-shield-name', '鋼鐵鱗'); set('sk-slam-name', '隕石踏');
            set('joy-atk-knob', '咬擊!');
        } else {
            set('sk-dash-ico', sk.dash.icon); set('sk-dash-name', sk.dash.name.slice(0, 3));
            set('sk-ranged-ico', sk.ranged.icon); set('sk-ranged-name', sk.ranged.name.slice(0, 3));
            set('sk-shield-ico', sk.shield.icon); set('sk-shield-name', sk.shield.name.slice(0, 3));
            set('sk-slam-ico', sk.slam.icon); set('sk-slam-name', sk.slam.name.slice(0, 3));
            set('joy-atk-knob', '普攻');
        }
    }

    addCharge(amount) {
        if (this.hero.isTransformed) return;
        const prev = this.superCharge;
        this.superCharge = clamp(this.superCharge + amount * this.getChargeMult(), 0, 100);
        if (prev < 100 && this.superCharge >= 100) {
            this.audio.playLevelUp();
            this.spawnParticles(this.hero.x, this.hero.y - 36, '🔥', 8);
            this.showToast('🔥 蓄力 100% 就緒！按 R / 點暴龍球【變身暴龍】！');
        }
        this.updateChargeUI();
    }

    updateChargeUI() {
        const pct = Math.floor(this.superCharge);
        const ready = pct >= 100 && !this.hero.isTransformed;
        const fill = document.getElementById('charge-fill');
        const label = document.getElementById('charge-label');
        const orb = document.getElementById('sk-super');
        const ring = document.getElementById('super-ring');
        const pctEl = document.getElementById('super-pct');
        const atkRing = document.getElementById('joy-atk-ring');
        if (fill) { fill.style.width = `${pct}%`; fill.classList.toggle('ready', ready); }
        if (label) label.textContent = this.hero.isTransformed
            ? `🦖 暴龍變身中 (${this.hero.transformTimer.toFixed(1)}s)`
            : (ready ? '🔥 蓄力 100%！按 R 變身暴龍！' : `⚡ 暴龍變身蓄力 ${pct}%`);
        if (orb) orb.classList.toggle('ready', ready);
        if (ring) ring.setAttribute('stroke-dashoffset', String(Math.round(220 * (1 - pct / 100))));
        if (pctEl) pctEl.textContent = this.hero.isTransformed ? 'MAX' : `${pct}%`;
        if (atkRing) atkRing.classList.toggle('super-ready', ready);
        const tPill = document.getElementById('transform-timer-pill');
        if (tPill) {
            tPill.classList.toggle('hidden', !this.hero.isTransformed);
            const secs = document.getElementById('transform-secs');
            if (secs) secs.textContent = Math.max(0, this.hero.transformTimer).toFixed(1);
        }
    }

    setHoldingCharge(active) { this.holdingCharge = active; document.getElementById('sk-charge')?.classList.toggle('charging', active); }
    triggerActiveCharge() {
        if (!['pvp', 'gym'].includes(this.scene) || this.hero.isTransformed) return;
        this.addCharge(6); this.audio.playCharge();
        this.spawnParticles(this.hero.x, this.hero.y - 24, '⚡', 3);
    }

    /* 【核心修復】嚴格檢查 superCharge >= 100 才允許變身暴龍！ */
    triggerTransformUltimate() {
        if (!['pvp', 'gym'].includes(this.scene)) { this.showToast('請進入練習室或單挑競技場施放變身！'); return false; }
        if (this.hero.isTransformed) { this.showToast('已經處於巨型暴龍型態囉！'); return false; }
        if (this.superCharge < 100) {
            this.audio.playRefuse();
            this.showToast(`⚠️ 蓄力不足 (${Math.floor(this.superCharge)}/100%)！命中對手或按住 Q 蓄力！`);
            this.popups.push({ x: this.hero.x, y: this.hero.y - 48, vy: -35, text: '需蓄滿100%!', color: '#fda4af', scale: 0.9, life: 0.85 });
            return false;
        }
        this.superCharge = 0; this.holdingCharge = false;
        const dur = this.getTransformDuration();
        this.hero.isTransformed = true; this.hero.transformTimer = dur; this.hero.transformMax = dur;
        this.hero.shieldHp += Math.round(this.getMaxHp() * 0.25);
        this.hero.shieldTimer = Math.max(this.hero.shieldTimer, dur);
        this.setHeroState('roar', 0.55);
        this.hero.squashX = 1.32; this.hero.squashY = 0.72;
        this.audio.playTransform();
        this.hitstopTimer = 0.08; this.screenShake = 11;
        this.flashAlpha = 0.62; this.flashColor = PixelSprites.getRexTheme(this.charId, this.suitVariant).flame;
        this.shockwaves.push({ x: this.hero.x, y: this.hero.y - 16, r: 8, maxR: 125, color: '#ffd166', life: 0.45, maxLife: 0.45 });
        this.shockwaves.push({ x: this.hero.x, y: this.hero.y - 16, r: 4, maxR: 92, color: '#ff4d6d', life: 0.35, maxLife: 0.35 });
        this.spawnParticles(this.hero.x, this.hero.y - 30, '🔥', 12);
        this.spawnParticles(this.hero.x, this.hero.y - 42, '⚡', 8);
        const roarDmg = this.rollDamage(this.getBaseAtk() * 1.4, false);
        this.applyAreaDamage(this.hero.x, this.hero.y - 14, 118, roarDmg.dmg, roarDmg.isCrit, 28);
        this.updateSkillLabels(); this.updateChargeUI();
        this.showToast(`🦖 覺醒變身【巨型暴龍】！持續 ${dur.toFixed(1)} 秒！`);
        this.cg.happytime();
        return true;
    }

    setHeroState(state, dur) { this.hero.state = state; this.hero.stateTimer = dur; this.hero.actionDur = Math.max(0.1, dur); }

    performNormalAttack(aimX = null, aimY = null) {
        if (!['pvp', 'gym'].includes(this.scene) || this.cooldowns.atk > 0) return;
        const isRex = this.hero.isTransformed;
        this.cooldowns.atk = isRex ? 0.32 : 0.24;
        const ax = aimX !== null ? aimX : this.hero.dir;
        const ay = aimY !== null ? aimY : 0;
        if (Math.abs(ax) > 0.1) this.hero.dir = ax >= 0 ? 1 : -1;
        this.setHeroState('punch', isRex ? 0.30 : 0.22);
        this.hero.squashX = 1.18; this.hero.squashY = 0.88;
        this.audio.playSlash();

        const slashColor = isRex ? '#ff7b00' : this.getChar().skills.atk.color;
        this.slashes.push({ x: this.hero.x + this.hero.dir * (isRex ? 38 : 24), y: this.hero.y - (isRex ? 26 : 18), dir: this.hero.dir, color: slashColor, scale: isRex ? 1.65 : 1.0, life: 0.22, maxLife: 0.22 });
        const res = this.rollDamage(this.getBaseAtk());
        if (this.applyAreaDamage(this.hero.x + this.hero.dir * 26, this.hero.y - 16, isRex ? 98 : 66, res.dmg, res.isCrit, isRex ? 20 : 10)) {
            this.addCharge(18);
        } else {
            this.projectiles.push({
                owner: 'player',
                x: this.hero.x + ax * 22, y: this.hero.y - (isRex ? 24 : 18) + ay * 10,
                vx: ax * 335, vy: ay * 335,
                dmg: Math.round(res.dmg * 0.72), isCrit: res.isCrit, color: slashColor,
                icon: isRex ? '🔥' : (this.charId === 'teacher' ? '🔱' : (this.charId === 'chuuni' ? '🗡️' : '🐾')),
                r: isRex ? 10 : 6, chargeGain: 15, life: 0.8
            });
        }
    }

    useSkill(id) {
        if (!['pvp', 'gym'].includes(this.scene)) { this.showToast('請進入練習室或單挑競技場施放技能！'); return; }
        if (this.cooldowns[id] > 0) { this.showToast(`技能冷卻中 (${this.cooldowns[id].toFixed(1)}s)`); return; }
        const isRex = this.hero.isTransformed;
        const lv = this.skillLevels[id] || 1;
        const skColor = isRex ? '#ff7b00' : this.getChar().skills[id].color;

        if (id === 'dash') {
            this.cooldowns.dash = Math.max(1.2, 2.5 - (lv - 1) * 0.16);
            this.hero.dashStartX = this.hero.x;
            this.hero.dashTargetX = clamp(this.hero.x + this.hero.dir * (isRex ? 132 : 110), 34, this.W - 34);
            this.setHeroState('dash', 0.34);
            this.hero.squashX = 1.28; this.hero.squashY = 0.78;
            this.audio.playRoar(); this.spawnParticles(this.hero.x, this.hero.y - 16, '💨', 5);
            const res = this.rollDamage(this.getBaseAtk() * (1.3 + (lv - 1) * 0.2));
            if (this.applyAreaDamage(this.hero.x + this.hero.dir * 52, this.hero.y - 16, isRex ? 115 : 88, res.dmg, res.isCrit, 24)) this.addCharge(22);
        } else if (id === 'ranged') {
            this.cooldowns.ranged = Math.max(0.8, 1.8 - (lv - 1) * 0.1);
            this.setHeroState('ranged', 0.28); this.audio.playSlash();
            const spd = 345 + (lv - 1) * 24;
            if (isRex) {
                this.audio.playRoar();
                [-0.18, 0, 0.18].forEach(ang => {
                    const res = this.rollDamage(this.getBaseAtk() * (0.95 + (lv - 1) * 0.14));
                    this.projectiles.push({ owner: 'player', x: this.hero.x + this.hero.dir * 34, y: this.hero.y - 30, vx: Math.cos(ang) * spd * this.hero.dir, vy: Math.sin(ang) * spd, dmg: res.dmg, isCrit: res.isCrit, color: PixelSprites.getRexTheme(this.charId, this.suitVariant).flame, icon: '🔥', r: 11, chargeGain: 0, life: 1.2 });
                });
            } else {
                const res = this.rollDamage(this.getBaseAtk() * (1.28 + (lv - 1) * 0.2));
                this.projectiles.push({ owner: 'player', x: this.hero.x + this.hero.dir * 22, y: this.hero.y - 20, vx: this.hero.dir * spd, vy: 0, dmg: res.dmg, isCrit: res.isCrit, color: skColor, icon: this.charId === 'teacher' ? '🏹' : (this.charId === 'chuuni' ? '🔮' : '🔥'), r: 8, chargeGain: 20, life: 1.4 });
            }
        } else if (id === 'shield') {
            this.cooldowns.shield = Math.max(3.8, 5.5 - (lv - 1) * 0.25);
            const sh = Math.round(this.getMaxHp() * (0.24 + (lv - 1) * 0.04));
            const heal = Math.round(this.getMaxHp() * (0.12 + (lv - 1) * 0.03));
            this.hero.shieldHp = Math.max(this.hero.shieldHp, sh); this.hero.shieldTimer = 4.2;
            if (this.scene === 'pvp') this.pvp.myHp = Math.min(this.pvp.myMaxHp, this.pvp.myHp + heal);
            this.stats.energy = Math.min(100, this.stats.energy + 12);
            this.setHeroState('roar', 0.34); this.audio.playShield(); this.addCharge(14);
            this.spawnParticles(this.hero.x, this.hero.y - 28, '🛡️', 6);
            this.popups.push({ x: this.hero.x, y: this.hero.y - 44, vy: -38, text: `+${heal} 護盾!`, color: '#4ade80', scale: 1.0, life: 0.9 });
        } else if (id === 'slam') {
            this.cooldowns.slam = Math.max(2.6, 4.2 - (lv - 1) * 0.2);
            this.setHeroState('slam', 0.44);
            this.hero.squashX = 1.3; this.hero.squashY = 0.72;
            this.audio.playHit(true); this.screenShake = 8.5; this.hitstopTimer = 0.045;
            const radius = (isRex ? 128 : 96) + (lv - 1) * 6;
            this.shockwaves.push({ x: this.hero.x, y: this.hero.y - 8, r: 8, maxR: radius, color: skColor, life: 0.38, maxLife: 0.38 });
            this.spawnParticles(this.hero.x, this.hero.y - 12, '💥', 9);
            const res = this.rollDamage(this.getBaseAtk() * (1.65 + (lv - 1) * 0.22));
            if (this.applyAreaDamage(this.hero.x, this.hero.y - 14, radius, res.dmg, res.isCrit, 30)) this.addCharge(28);
        }
    }

    rewardGymHit(isCrit) {
        const gainCoins = (isCrit ? 18 : 10) + (this.hero.isTransformed ? 10 : 0);
        this.coins += gainCoins;
        this.records.punches = (this.records.punches || 0) + 1;
        this.gainExp(isCrit ? 14 : 9);
        this.popups.push({ x: this.bag.x + 14, y: 128, vy: -42, text: `+${gainCoins}G`, color: '#fde047', scale: 0.85, life: 0.75 });
    }

    applyAreaDamage(cx, cy, radius, dmg, isCrit, knockback = 14) {
        let hitAny = false;
        if (this.scene === 'gym') {
            if (Math.hypot(cx - this.bag.x, cy - 172) < radius + 48) {
                hitAny = true;
                this.bag.vel += (isCrit ? 9.0 : 5.4);
                this.bag.flash = 1.0;
                this.registerCombo();
                this.spawnPopup(this.bag.x, 146, dmg, isCrit);
                this.spawnParticles(this.bag.x, 166, '💥', 4);
                this.rewardGymHit(isCrit);
            }
        } else if (this.scene === 'pvp' && this.pvp.active) {
            if (Math.hypot(cx - this.pvp.enX, cy - (this.pvp.enY - 18)) < radius + 24) {
                hitAny = true;
                this.applyDamageToEnemy(dmg, isCrit, knockback);
            }
        }
        return hitAny;
    }

    applyDamageToEnemy(dmg, isCrit, knockback = 12) {
        if (!this.pvp.active) return;
        let final = this.pvp.enTransformed ? Math.round(dmg * 0.72) : dmg;
        this.pvp.enHp = Math.max(0, this.pvp.enHp - final);
        this.pvp.enHitFlash = 1.0;
        this.pvp.enX = clamp(this.pvp.enX + Math.sign(this.pvp.enX - this.hero.x || 1) * knockback, 36, this.W - 36);
        this.registerCombo();
        this.audio.playHit(isCrit);
        this.screenShake = Math.max(this.screenShake, isCrit ? 6.5 : 3.2);
        if (isCrit) this.hitstopTimer = 0.04;
        this.spawnPopup(this.pvp.enX, this.pvp.enY - 38, final, isCrit);
        this.spawnParticles(this.pvp.enX, this.pvp.enY - 22, isCrit ? '🔥' : '💥', isCrit ? 7 : 4);
        if (this.pvp.roomCode && this.pvp.role !== 'bot') {
            this.pvpChannel?.postMessage({ type: 'HIT', roomCode: this.pvp.roomCode, dmg: final, fromX: this.hero.x });
        }
        if (this.pvp.enHp <= 0) this.finishPvP(true);
    }

    applyDamageToPlayer(dmg, fromX = 350) {
        if (!this.pvp.active) return;
        let final = this.hero.isTransformed ? Math.round(dmg * 0.7) : dmg;
        if (this.hero.shieldHp > 0) {
            const abs = Math.min(this.hero.shieldHp, final);
            this.hero.shieldHp -= abs; final -= abs;
        }
        this.pvp.myHp = Math.max(0, this.pvp.myHp - final);
        this.hero.hitFlash = 1.0; this.hero.squashX = 0.82; this.hero.squashY = 1.18;
        this.hero.x = clamp(this.hero.x + Math.sign(this.hero.x - fromX || -1) * 14, 34, this.W - 34);
        this.audio.playHit(false); this.screenShake = Math.max(this.screenShake, 4.5);
        this.spawnPopup(this.hero.x, this.hero.y - 38, final, false, '#ff6b8b');
        this.addCharge(10);
        if (this.pvp.myHp <= 0) this.finishPvP(false);
    }

    finishPvP(won) {
        this.pvp.active = false; this.hero.isTransformed = false; this.holdingCharge = false;
        const dc = DIFF_CONFIG[this.pvp.diff] || DIFF_CONFIG.hard;
        if (won) {
            const reward = Math.round((380 + this.stats.level * 50) * dc.coinMult);
            this.coins += reward; this.records.wins += 1;
            this.stats.happy = Math.min(100, this.stats.happy + 15);
            this.gainExp(Math.round(85 * dc.coinMult));
            this.audio.playLevelUp(); this.cg.happytime();
            document.getElementById('res-icon').textContent = '🏆';
            document.getElementById('res-title').textContent = '單挑勝利！';
            document.getElementById('res-desc').textContent = `${this.playerName} 與 ${this.getChar().name} 擊敗 ${this.pvp.opponentName}！`;
            document.getElementById('res-rewards').textContent = `獎勵：💰 +${reward} 金幣 ｜ ⭐ +${Math.round(85 * dc.coinMult)} EXP ｜ 💖 +15 心情`;
        } else {
            this.coins += 120; this.audio.playFail();
            document.getElementById('res-icon').textContent = '💫';
            document.getElementById('res-title').textContent = '可惜落敗...';
            document.getElementById('res-desc').textContent = '先到升級中心強化能力與技能，下次變身暴龍復仇！';
            document.getElementById('res-rewards').textContent = '參與鼓勵獎：💰 +120 金幣';
        }
        document.getElementById('result-modal').classList.remove('hidden');
        this.updateHUD(); this.saveGame(false);
    }

    registerCombo() { this.combo += 1; this.comboTimer = 2.8; }
    spawnParticles(x, y, symbol, count = 5) {
        for (let i = 0; i < count; i++) {
            this.particles.push({ x: x + (Math.random() - 0.5) * 24, y: y + (Math.random() - 0.5) * 16, vx: (Math.random() - 0.5) * 70, vy: -45 - Math.random() * 55, symbol, life: 0.9 + Math.random() * 0.25 });
        }
    }
    spawnPopup(x, y, val, isCrit = false, color = null) {
        this.popups.push({ x: x + (Math.random() - 0.5) * 14, y, vy: -58, text: isCrit ? `暴擊 -${val}!` : `-${val}`, color: color || (isCrit ? '#fde047' : '#fff'), scale: isCrit ? 1.28 : 1.0, life: 0.85 });
    }
    showToast(msg) {
        const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show');
        clearTimeout(this.toastT); this.toastT = setTimeout(() => el.classList.remove('show'), 2300);
    }

    /* ==================== 輸入系統 ==================== */
    bindInputs() {
        window.addEventListener('keydown', (e) => {
            if (this.appState !== 'playing') { if (e.key === 'Enter' && this.appState === 'title') this.startNewGameFlow(); return; }
            const k = e.key.toLowerCase();
            if (k === 'escape' || k === 'p') {
                if (!document.getElementById('upgrade-overlay').classList.contains('hidden')) this.closeUpgradeCenter();
                else if (!document.getElementById('lobby-modal').classList.contains('hidden')) this.closeLobbyModal();
                else if (!document.getElementById('menu-hub-overlay').classList.contains('hidden')) this.closeMenuHub();
                else this.openMenuHub();
                return;
            }
            if (this.paused) return;
            this.keys[k] = true;
            if (k === 'j' || k === 'z') this.performNormalAttack();
            else if (k === 'k' || k === 'x') this.useSkill('dash');
            else if (k === 'l' || k === 'c') this.useSkill('ranged');
            else if (k === 'u' || k === 'v') this.useSkill('shield');
            else if (k === 'i') this.useSkill('slam');
            else if (k === 'q') { this.chargeKeyDown = true; this.setHoldingCharge(true); }
            else if (k === 'r' || k === ' ') { e.preventDefault(); this.triggerTransformUltimate(); }
        });
        window.addEventListener('keyup', (e) => {
            const k = e.key.toLowerCase();
            this.keys[k] = false;
            if (k === 'q') { this.chargeKeyDown = false; this.setHoldingCharge(false); }
        });
        window.addEventListener('blur', () => { this.keys = {}; this.chargeKeyDown = false; this.setHoldingCharge(false); this.resetJoysticks(); });

        this.canvas.addEventListener('pointerdown', (e) => {
            if (this.appState !== 'playing' || this.paused) return;
            this.audio.unlock();
            const r = this.canvas.getBoundingClientRect();
            const x = (e.clientX - r.left) * (this.W / r.width);
            const y = (e.clientY - r.top) * (this.H / r.height);
            if (Math.hypot(x - this.hero.x, y - (this.hero.y - 26)) < 36) { this.interactHero(); return; }
            if (this.scene === 'room' && !this.isSleeping && !this.isRunaway && !this.teacherOut.active && y > 170) this.hero.targetX = clamp(x, 56, 424);
            else if (this.scene === 'gym') this.performNormalAttack();
        });

        const mz = document.getElementById('joy-move-zone'), mk = document.getElementById('joy-move-knob');
        const setMove = (cx, cy) => {
            const r = mz.getBoundingClientRect();
            let dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
            const d = Math.hypot(dx, dy);
            if (d > 30) { dx = dx / d * 30; dy = dy / d * 30; }
            mk.style.transform = `translate(${dx}px,${dy}px)`;
            this.joy.dx = d > 5 ? dx / 30 : 0; this.joy.dy = d > 5 ? dy / 30 : 0;
        };
        mz?.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); mz.setPointerCapture(e.pointerId); this.joy.moveId = e.pointerId; this.joy.moveActive = true; setMove(e.clientX, e.clientY); });
        mz?.addEventListener('pointermove', e => { if (this.joy.moveActive && e.pointerId === this.joy.moveId) setMove(e.clientX, e.clientY); });
        const endM = e => { if (e.pointerId !== this.joy.moveId) return; this.joy.moveActive = false; this.joy.moveId = null; this.joy.dx = 0; this.joy.dy = 0; mk.style.transform = 'translate(0,0)'; };
        mz?.addEventListener('pointerup', endM); mz?.addEventListener('pointercancel', endM);

        const az = document.getElementById('joy-atk-zone'), ak = document.getElementById('joy-atk-knob');
        const setAim = (cx, cy) => {
            const r = az.getBoundingClientRect();
            let dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
            const d = Math.hypot(dx, dy);
            if (d > 6) { this.joy.aimX = dx / d; this.joy.aimY = dy / d; } else { this.joy.aimX = this.hero.dir; this.joy.aimY = 0; }
            if (d > 26) { dx = dx / d * 26; dy = dy / d * 26; }
            ak.style.transform = `translate(${dx}px,${dy}px)`;
        };
        az?.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); az.setPointerCapture(e.pointerId); this.joy.atkId = e.pointerId; this.joy.atkActive = true; this.joy.holdTime = 0; setAim(e.clientX, e.clientY); });
        az?.addEventListener('pointermove', e => { if (this.joy.atkActive && e.pointerId === this.joy.atkId) setAim(e.clientX, e.clientY); });
        az?.addEventListener('pointerup', e => {
            if (e.pointerId !== this.joy.atkId) return;
            const heldLong = this.joy.holdTime >= this.joy.superHoldNeed;
            this.joy.atkActive = false; this.joy.atkId = null; this.joy.holdTime = 0;
            ak.style.transform = 'translate(0,0)'; ak.classList.remove('super-charged');
            ak.textContent = this.hero.isTransformed ? '咬擊!' : '普攻';
            document.getElementById('atk-hold-ring')?.setAttribute('stroke-dashoffset', '270');
            if (heldLong && !this.hero.isTransformed) {
                if (this.superCharge >= 100) this.triggerTransformUltimate();
                else { this.performNormalAttack(this.joy.aimX, this.joy.aimY); this.showToast(`⚠️ 能量未滿 100% (${Math.floor(this.superCharge)}%)！`); }
            } else { this.performNormalAttack(this.joy.aimX, this.joy.aimY); }
        });
        az?.addEventListener('pointercancel', e => {
            if (e.pointerId !== this.joy.atkId) return;
            this.joy.atkActive = false; this.joy.atkId = null; this.joy.holdTime = 0;
            ak.style.transform = 'translate(0,0)'; ak.classList.remove('super-charged');
            document.getElementById('atk-hold-ring')?.setAttribute('stroke-dashoffset', '270');
        });
    }

    resetJoysticks() {
        this.joy.moveActive = false; this.joy.moveId = null; this.joy.dx = 0; this.joy.dy = 0;
        this.joy.atkActive = false; this.joy.atkId = null; this.joy.holdTime = 0;
        const mk = document.getElementById('joy-move-knob'), ak = document.getElementById('joy-atk-knob');
        if (mk) mk.style.transform = 'translate(0,0)';
        if (ak) { ak.style.transform = 'translate(0,0)'; ak.classList.remove('super-charged'); }
        document.getElementById('atk-hold-ring')?.setAttribute('stroke-dashoffset', '270');
    }

    toggleSound() { this.audio.enabled = !this.audio.enabled; this.updateSoundButtons(); if (this.audio.enabled) this.audio.playClick(); }
    toggleBgm() { this.audio.bgmEnabled = !this.audio.bgmEnabled; this.updateSoundButtons(); }
    updateSoundButtons() {
        const icon = this.audio.enabled ? '🔊' : '🔇', txt = this.audio.enabled ? '🔊 音效：開' : '🔇 音效：關';
        const h = document.getElementById('hud-sound-btn'); if (h) h.textContent = icon;
        const t = document.getElementById('title-sound-btn'); if (t) t.textContent = txt;
        const m = document.getElementById('mh-sound-btn'); if (m) m.textContent = txt;
        const b = document.getElementById('mh-bgm-btn'); if (b) b.textContent = this.audio.bgmEnabled ? '🎵 節奏：開' : '🎵 節奏：關';
    }
    toggleFullscreen() {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
    }

    /* ==================== 主更新迴圈 ==================== */
    update(dt) {
        this.time += dt;
        this.motes.forEach(m => { m.y -= m.v * dt; m.x += Math.sin(this.time + m.p) * 8 * dt; if (m.y < -10) { m.y = 290; m.x = Math.random() * 480; } });

        if (this.appState !== 'playing') { this.renderTitleAndPreviews(); return; }
        if (this.paused) { this.renderPortrait('mh-portrait-canvas', this.charId, 1.85); return; }
        if (this.hitstopTimer > 0) { this.hitstopTimer -= dt; return; }

        if (this.screenShake > 0) this.screenShake = Math.max(0, this.screenShake - dt * 32);
        if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - dt * 2.2);
        if (this.comboTimer > 0) { this.comboTimer -= dt; if (this.comboTimer <= 0) this.combo = 0; }
        if (this.clickReset > 0) { this.clickReset -= dt; if (this.clickReset <= 0) this.clickCombo = 0; }

        this.hero.squashX += (1 - this.hero.squashX) * Math.min(1, dt * 14);
        this.hero.squashY += (1 - this.hero.squashY) * Math.min(1, dt * 14);
        if (this.hero.hitFlash > 0) this.hero.hitFlash = Math.max(0, this.hero.hitFlash - dt * 5);
        if (this.hero.speechTimer > 0) { this.hero.speechTimer -= dt; if (this.hero.speechTimer <= 0) this.hero.speech = ''; }
        this.hero.blinkTimer -= dt;
        if (this.hero.blinkTimer <= 0) { this.hero.blinking = !this.hero.blinking; this.hero.blinkTimer = this.hero.blinking ? 0.13 : 2.4 + Math.random() * 2.8; }

        for (const k of Object.keys(this.cooldowns)) {
            if (this.cooldowns[k] > 0) this.cooldowns[k] = Math.max(0, this.cooldowns[k] - dt);
            const btn = document.getElementById(`sk-${k}`), cd = document.getElementById(`cd-${k}`);
            if (btn && cd) {
                if (this.cooldowns[k] > 0.04) { btn.classList.add('on-cd'); cd.textContent = this.cooldowns[k].toFixed(1); }
                else { btn.classList.remove('on-cd'); cd.textContent = ''; }
            }
        }
        const s3 = document.getElementById('btn-slot3'), cd3 = document.getElementById('cd-slot3');
        if (s3 && cd3) {
            if (this.cooldowns.entertain > 0.04) { s3.classList.add('on-cd'); cd3.textContent = `${this.cooldowns.entertain.toFixed(1)}s`; }
            else s3.classList.remove('on-cd');
        }

        if (this.hero.shieldTimer > 0) { this.hero.shieldTimer -= dt; if (this.hero.shieldTimer <= 0) this.hero.shieldHp = 0; }
        if (this.hero.isTransformed) {
            this.hero.transformTimer -= dt;
            if (Math.random() < 0.35) this.spawnParticles(this.hero.x + (Math.random() - 0.5) * 32, this.hero.y - 10, '🔥', 1);
            if (this.hero.transformTimer <= 0) {
                this.hero.isTransformed = false; this.hero.transformTimer = 0;
                this.spawnParticles(this.hero.x, this.hero.y - 26, '💨', 8);
                this.updateSkillLabels(); this.showToast('暴龍變身結束，恢復原狀！');
            }
            this.updateChargeUI();
        }

        if ((this.holdingCharge || this.chargeKeyDown) && !this.hero.isTransformed && ['pvp', 'gym'].includes(this.scene)) {
            this.addCharge(24 * dt);
            if (Math.random() < 0.25) this.spawnParticles(this.hero.x + (Math.random() - 0.5) * 28, this.hero.y - 14, '⚡', 1);
        }

        if (this.joy.atkActive) {
            this.joy.holdTime += dt;
            const ring = document.getElementById('atk-hold-ring'), ak = document.getElementById('joy-atk-knob');
            if (this.superCharge >= 100 && !this.hero.isTransformed) {
                const ratio = clamp(this.joy.holdTime / this.joy.superHoldNeed, 0, 1);
                ring?.setAttribute('stroke-dashoffset', String(Math.round(270 * (1 - ratio))));
                if (ratio >= 1 && ak && !ak.classList.contains('super-charged')) {
                    ak.classList.add('super-charged'); ak.textContent = '變身!';
                    this.audio.tone(880, 0.08, 'triangle', 0.08);
                }
            } else { ring?.setAttribute('stroke-dashoffset', '270'); }
        }

        if (!this.isRunaway) {
            this.dayTimer += dt * (this.isSleeping ? 1.8 : 1.0);
            if (this.dayTimer >= this.dayLength) {
                this.dayTimer = 0; this.day += 1;
                if (this.charId === 'dino') {
                    if (!this.fedToday) {
                        this.daysUnfed += 1;
                        if (this.daysUnfed >= 3) this.triggerRunaway();
                        else { this.audio.playRefuse(); this.showToast(`⚠️ 第 ${this.day} 天：暴龍男孩已 ${this.daysUnfed} 天沒吃！`); }
                    } else this.daysUnfed = 0;
                    this.fedToday = false;
                } else this.showToast(`🌅 天亮了！進入第 ${this.day} 天！`);
                this.updateEventBanner(); this.updateHUD(); this.saveGame(false);
            }
        }

        if (this.charId === 'teacher' && this.scene === 'room' && !this.isSleeping) {
            if (this.teacherOut.active) { this.teacherOut.timer -= dt; this.updateEventBanner(); if (this.teacherOut.timer <= 0) this.finishTeacherBrawlTrip(); }
            else { this.teacherOut.cooldown -= dt; if (this.teacherOut.cooldown <= 0) this.triggerTeacherBrawlTrip(); }
        }

        this.statDecayTimer += dt;
        if (this.statDecayTimer >= 4.2) {
            this.statDecayTimer = 0;
            if (!this.isSleeping && !this.isRunaway) {
                const c = this.getChar();
                this.stats.hunger = Math.max(4, this.stats.hunger - Math.max(1, Math.round(3 - (this.statLevels.app - 1) * 0.35)));
                this.stats.happy = Math.max(6, this.stats.happy - Math.round(2 * c.moodDecayMult));
                this.stats.energy = Math.max(6, this.stats.energy - 2);
                if (this.charId === 'chuuni' && this.stats.happy < 45 && !this.hero.speech) {
                    this.heroSay(c.quotes.idle[Math.floor(Math.random() * c.quotes.idle.length)], 2.2);
                }
                this.updateHUD();
            }
        }

        if (this.isSleeping) {
            this.sleepTimer += dt;
            if (Math.random() < 0.04) this.spawnParticles(this.hero.x - 10, this.hero.y - 16, '💤', 1);
            if (this.sleepTimer >= 1.2) {
                this.sleepTimer = 0;
                this.stats.energy = Math.min(100, this.stats.energy + 9);
                if (this.stats.energy >= 100) this.toggleSleep();
                this.updateHUD();
            }
        }

        if (this.hero.stateTimer > 0) {
            this.hero.stateTimer -= dt;
            if (this.hero.state === 'dash') {
                const t = easeOutCubic(clamp(1 - this.hero.stateTimer / this.hero.actionDur, 0, 1));
                this.hero.x = this.hero.dashStartX + (this.hero.dashTargetX - this.hero.dashStartX) * t;
                this.afterimages.push({ x: this.hero.x, y: this.hero.y, color: this.getChar().skills.dash.color, life: 0.45 });
            }
            if (this.hero.stateTimer <= 0) this.hero.state = 'idle';
        }

        if (this.scene === 'room') this.updateRoom(dt);
        else if (this.scene === 'gym') this.updateGym(dt);
        else if (this.scene === 'pvp') this.updatePvP(dt);

        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const p = this.projectiles[i];
            p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
            let hit = false;
            if (p.owner === 'player') {
                if (this.scene === 'pvp' && this.pvp.active && Math.hypot(p.x - this.pvp.enX, p.y - (this.pvp.enY - 18)) < 26 + p.r) {
                    hit = true; this.applyDamageToEnemy(p.dmg, p.isCrit, 12); if (p.chargeGain) this.addCharge(p.chargeGain);
                } else if (this.scene === 'gym' && Math.hypot(p.x - this.bag.x, p.y - 172) < 30 + p.r) {
                    hit = true; this.bag.vel += 4.6; this.bag.flash = 1.0;
                    this.spawnPopup(this.bag.x, 146, p.dmg, p.isCrit);
                    if (p.chargeGain) this.addCharge(p.chargeGain);
                    this.rewardGymHit(p.isCrit);
                }
            } else if (p.owner === 'enemy' && this.scene === 'pvp' && this.pvp.active && Math.hypot(p.x - this.hero.x, p.y - (this.hero.y - 18)) < 24 + p.r) {
                hit = true; this.applyDamageToPlayer(p.dmg, p.x);
            }
            if (hit || p.life <= 0 || p.x < -30 || p.x > this.W + 30) this.projectiles.splice(i, 1);
        }

        for (let i = this.particles.length - 1; i >= 0; i--) { const p = this.particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 80 * dt; p.life -= dt * 1.1; if (p.life <= 0) this.particles.splice(i, 1); }
        for (let i = this.popups.length - 1; i >= 0; i--) { const d = this.popups[i]; d.y += d.vy * dt; d.vy *= 0.9; d.life -= dt * 1.15; if (d.life <= 0) this.popups.splice(i, 1); }
        for (let i = this.slashes.length - 1; i >= 0; i--) { this.slashes[i].life -= dt; if (this.slashes[i].life <= 0) this.slashes.splice(i, 1); }
        for (let i = this.afterimages.length - 1; i >= 0; i--) { this.afterimages[i].life -= dt * 2.4; if (this.afterimages[i].life <= 0) this.afterimages.splice(i, 1); }
        for (let i = this.shockwaves.length - 1; i >= 0; i--) {
            const s = this.shockwaves[i]; s.life -= dt;
            s.r = s.maxR * easeOutCubic(1 - s.life / s.maxLife);
            if (s.life <= 0) this.shockwaves.splice(i, 1);
        }
    }

    updateRoom(dt) {
        if (this.isSleeping || this.isRunaway || this.teacherOut.active) return;
        if (this.roomBall.active) {
            const b = this.roomBall;
            if (b.kickCd > 0) b.kickCd -= dt;
            b.vy += 420 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vx * 0.04 * dt;
            if (b.x < 52) { b.x = 52; b.vx = Math.abs(b.vx) * 0.9; }
            if (b.x > this.W - 52) { b.x = this.W - 52; b.vx = -Math.abs(b.vx) * 0.9; }
            if (b.y > 234) { b.y = 234; b.vy = -Math.max(150, Math.abs(b.vy) * 0.84); }
            if (b.y < 62)  { b.y = 62;  b.vy = Math.abs(b.vy) * 0.8; }
            const dx = b.x - this.hero.x;
            if (Math.abs(dx) > 18) { this.hero.dir = dx > 0 ? 1 : -1; this.hero.x += this.hero.dir * 96 * dt; this.hero.state = 'walk'; }
            if (b.kickCd <= 0 && Math.abs(dx) < 26 && b.y > 170) {
                b.kickCd = 0.45; b.kicks += 1;
                b.vx = this.hero.dir * (122 + Math.random() * 60); b.vy = -195 - Math.random() * 45;
                this.hero.squashX = 1.22; this.hero.squashY = 0.8;
                this.audio.tone(680, 0.06, 'triangle', 0.07); this.spawnParticles(b.x, b.y, '✨', 2);
                if (b.kicks >= b.maxKicks) { b.active = false; this.hero.state = 'idle'; this.heroSay(this.charId === 'chuuni' ? '無趣...' : '玩膩了~', 1.6); }
            }
            return;
        }
        if (this.hero.stateTimer > 0) return;
        const dx = this.hero.targetX - this.hero.x;
        if (Math.abs(dx) > 2.5) { this.hero.dir = dx > 0 ? 1 : -1; this.hero.x += this.hero.dir * 54 * dt; this.hero.state = 'walk'; }
        else {
            this.hero.state = 'idle'; this.hero.aiWalkTimer -= dt;
            if (this.hero.aiWalkTimer <= 0) { this.hero.aiWalkTimer = 2.8 + Math.random() * 3.0; this.hero.targetX = 82 + Math.random() * 310; }
        }
    }

    updateGym(dt) {
        this.movePlayerByInput(dt);
        this.bag.vel += (-30 * this.bag.angle - 5.2 * this.bag.vel) * dt;
        this.bag.angle += this.bag.vel * dt;
        if (this.bag.flash > 0) this.bag.flash = Math.max(0, this.bag.flash - dt * 4);
    }

    updatePvP(dt) {
        if (!this.pvp.active) return;
        this.movePlayerByInput(dt);
        const dc = DIFF_CONFIG[this.pvp.diff] || DIFF_CONFIG.hard;
        if (this.pvp.enHitFlash > 0) this.pvp.enHitFlash = Math.max(0, this.pvp.enHitFlash - dt * 5);
        if (this.pvp.enStateTimer > 0) { this.pvp.enStateTimer -= dt; if (this.pvp.enStateTimer <= 0) this.pvp.enState = 'idle'; }
        if (this.pvp.enTransformed) { this.pvp.enTransformTimer -= dt; if (this.pvp.enTransformTimer <= 0) this.pvp.enTransformed = false; }

        if (this.pvp.role === 'bot') {
            const dist = this.hero.x - this.pvp.enX;
            this.pvp.enDir = dist >= 0 ? 1 : -1;
            const targetY = clamp(this.hero.y + Math.sin(this.time * 2.2) * 18, 192, 266);
            this.pvp.enY += (targetY - this.pvp.enY) * Math.min(1, dt * 2.4);
            if (Math.abs(dist) > 84) {
                this.pvp.enX = clamp(this.pvp.enX + Math.sign(dist) * 68 * dt, 38, this.W - 38);
                if (this.pvp.enStateTimer <= 0) this.pvp.enState = 'walk';
            }
            this.pvp.enAiTimer -= dt;
            if (this.pvp.enAiTimer <= 0) {
                this.pvp.enAiTimer = (1.05 + Math.random() * 0.65) * dc.aiSpeed;
                this.pvp.enCharge = Math.min(100, this.pvp.enCharge + 16);
                if (this.pvp.enCharge >= 100 && !this.pvp.enTransformed) {
                    this.pvp.enCharge = 0; this.pvp.enTransformed = true; this.pvp.enTransformTimer = 6.5;
                    this.pvp.enState = 'roar'; this.pvp.enStateTimer = 0.45;
                    this.audio.playRoar();
                    this.shockwaves.push({ x: this.pvp.enX, y: this.pvp.enY - 14, r: 8, maxR: 88, color: '#ff4d6d', life: 0.4, maxLife: 0.4 });
                    this.showToast(`⚠️ ${this.pvp.opponentName} 蓄力滿變身暴龍了！`);
                } else if (Math.abs(dist) < 78) {
                    this.pvp.enState = 'punch'; this.pvp.enStateTimer = 0.3;
                    this.applyDamageToPlayer(Math.round((10 + this.stats.level * 2.2) * dc.dmgMult * (this.pvp.enTransformed ? 1.38 : 1)), this.pvp.enX);
                } else {
                    this.pvp.enState = 'ranged'; this.pvp.enStateTimer = 0.3;
                    this.projectiles.push({
                        owner: 'enemy', x: this.pvp.enX + this.pvp.enDir * 22, y: this.pvp.enY - 20,
                        vx: this.pvp.enDir * 255, vy: 0,
                        dmg: Math.round((9 + this.stats.level * 1.8) * dc.dmgMult * (this.pvp.enTransformed ? 1.32 : 1)),
                        isCrit: false, color: '#ff4d6d', icon: this.pvp.enTransformed ? '🔥' : (this.pvp.opponentId === 'teacher' ? '🏹' : '🔮'),
                        r: this.pvp.enTransformed ? 9 : 6, life: 1.5
                    });
                }
            }
        }
    }

    movePlayerByInput(dt) {
        let mx = 0, my = 0;
        if (this.keys['a'] || this.keys['arrowleft']) mx -= 1;
        if (this.keys['d'] || this.keys['arrowright']) mx += 1;
        if (this.keys['w'] || this.keys['arrowup']) my -= 1;
        if (this.keys['s'] || this.keys['arrowdown']) my += 1;
        if (this.joy.moveActive) { mx = this.joy.dx; my = this.joy.dy; }
        const len = Math.hypot(mx, my);
        if (len > 0.08 && this.hero.state !== 'dash') {
            const spd = this.getMoveSpeed();
            this.hero.x = clamp(this.hero.x + (mx / Math.max(1, len)) * spd * dt, 34, this.W - 34);
            this.hero.y = clamp(this.hero.y + (my / Math.max(1, len)) * spd * 0.72 * dt, 190, 268);
            if (Math.abs(mx) > 0.1) this.hero.dir = mx > 0 ? 1 : -1;
            if (this.hero.stateTimer <= 0) this.hero.state = 'walk';
        } else if (this.hero.stateTimer <= 0) this.hero.state = 'idle';
    }

    /* ==================== 主繪製（2× HD 高清渲染） ==================== */
    draw() {
        const ctx = this.ctx;
        ctx.save();
        ctx.scale(this.dpr, this.dpr);
        if (this.screenShake > 0.2) ctx.translate((Math.random() - 0.5) * this.screenShake * 1.5, (Math.random() - 0.5) * this.screenShake * 1.5);
        ctx.clearRect(-12, -12, this.W + 24, this.H + 24);

        if (this.scene === 'room') this.drawRoomBg(ctx);
        else if (this.scene === 'gym') { this.drawGymBg(ctx); this.drawPunchingBag(ctx); }
        else if (this.scene === 'pvp') { this.drawArenaBg(ctx); this.drawPvpBarsAndEnemy(ctx); }

        for (const s of this.shockwaves) {
            ctx.save(); ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
            ctx.strokeStyle = s.color; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.ellipse(s.x, s.y, s.r, s.r * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
        }
        for (const a of this.afterimages) {
            ctx.save(); ctx.globalAlpha = a.life * 0.42; ctx.fillStyle = a.color;
            ctx.beginPath(); ctx.ellipse(a.x, a.y - 22, 16, 22, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }

        const hiddenInRoom = this.scene === 'room' && (this.isRunaway || this.teacherOut.active);
        if (!hiddenInRoom) {
            PixelSprites.drawCharacter(ctx, this.charId, {
                x: this.hero.x, y: this.hero.y, dir: this.hero.dir, scale: 1.1,
                time: this.time, state: this.hero.state, suitVariant: this.suitVariant,
                hitFlash: this.hero.hitFlash, isTransformed: this.hero.isTransformed,
                shieldActive: this.hero.shieldHp > 0, charging: this.holdingCharge || this.chargeKeyDown,
                actionProg: 1 - this.hero.stateTimer / this.hero.actionDur,
                blink: this.hero.blinking, sleeping: this.isSleeping && this.scene === 'room',
                squashX: this.hero.squashX, squashY: this.hero.squashY
            });
            this.drawSpeechBubble(ctx);
        } else if (this.isRunaway) {
            ctx.fillStyle = '#fffbeb'; ctx.fillRect(216, 224, 38, 26);
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2; ctx.strokeRect(216, 224, 38, 26);
            ctx.fillStyle = '#92400e'; ctx.fillRect(222, 231, 26, 2); ctx.fillRect(222, 236, 20, 2); ctx.fillRect(222, 241, 24, 2);
        }

        if (this.scene === 'room' && this.roomBall.active) {
            const b = this.roomBall;
            ctx.fillStyle = 'rgba(0,0,0,0.24)'; ctx.beginPath(); ctx.ellipse(b.x, 240, Math.max(4, 11 - (234 - b.y) * 0.05), 3.6, 0, 0, Math.PI * 2); ctx.fill();
            ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
            ctx.fillStyle = '#ff6b8b'; ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffe66d'; ctx.fillRect(-3, -b.r + 1, 6, b.r * 2 - 2);
            ctx.fillStyle = '#38bdf8'; ctx.fillRect(-b.r + 1, -2, b.r * 2 - 2, 4);
            ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
        }

        for (const s of this.slashes) {
            const p = 1 - s.life / s.maxLife;
            ctx.save(); ctx.globalAlpha = 1 - p; ctx.translate(s.x, s.y);
            ctx.scale(s.dir * s.scale * (0.9 + p * 0.45), s.scale);
            ctx.strokeStyle = s.color; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 20, -1.2, 1.2); ctx.stroke();
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(3, 0, 16, -0.9, 0.9); ctx.stroke();
            ctx.restore();
        }

        ctx.font = '16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (const p of this.projectiles) {
            ctx.save(); ctx.fillStyle = p.color; ctx.globalAlpha = 0.4;
            ctx.beginPath(); ctx.arc(p.x - p.vx * 0.03, p.y - p.vy * 0.03, p.r + 3.5, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
            ctx.fillText(p.icon, p.x, p.y + 1);
            ctx.restore();
        }

        for (const p of this.particles) { ctx.save(); ctx.globalAlpha = Math.max(0, p.life); ctx.font = '15px sans-serif'; ctx.fillText(p.symbol, p.x, p.y); ctx.restore(); }
        for (const d of this.popups) {
            ctx.save(); ctx.globalAlpha = Math.min(1, d.life * 1.4);
            ctx.font = `900 ${Math.round(13 * d.scale)}px "Noto Sans TC", sans-serif`; ctx.textAlign = 'center';
            ctx.lineWidth = 3.5; ctx.strokeStyle = '#141122'; ctx.strokeText(d.text, d.x, d.y);
            ctx.fillStyle = d.color; ctx.fillText(d.text, d.x, d.y);
            ctx.restore();
        }

        if (this.combo >= 2 && ['gym', 'pvp'].includes(this.scene)) {
            ctx.save(); ctx.font = '900 18px "Noto Sans TC", sans-serif';
            ctx.lineWidth = 4; ctx.strokeStyle = '#141122'; ctx.strokeText(`${this.combo} COMBO!`, 18, 130);
            ctx.fillStyle = '#fde047'; ctx.fillText(`${this.combo} COMBO!`, 18, 130);
            ctx.restore();
        }

        if (this.isSleeping && this.scene === 'room') {
            ctx.fillStyle = 'rgba(14, 20, 54, 0.48)'; ctx.fillRect(0, 0, this.W, this.H);
            // 溫暖夜燈暈光
            const lg = ctx.createRadialGradient(294, 152, 4, 294, 152, 95);
            lg.addColorStop(0, 'rgba(255, 224, 130, 0.35)'); lg.addColorStop(1, 'rgba(255, 224, 130, 0)');
            ctx.fillStyle = lg; ctx.fillRect(190, 60, 220, 190);
        }

        if (this.flashAlpha > 0.02) {
            ctx.fillStyle = this.flashColor; ctx.globalAlpha = this.flashAlpha;
            ctx.fillRect(0, 0, this.W, this.H); ctx.globalAlpha = 1;
        }
        ctx.restore();
    }

    drawSpeechBubble(ctx) {
        if (!this.hero.speech) return;
        ctx.save();
        ctx.font = '700 11.5px "Noto Sans TC", sans-serif';
        const tw = Math.ceil(ctx.measureText(this.hero.speech).width);
        const bw = Math.max(54, tw + 20), bh = 23;
        const bx = clamp(this.hero.x, bw / 2 + 12, this.W - bw / 2 - 12);
        const by = clamp(this.hero.y - (this.hero.isTransformed ? 118 : 84), 56, this.H - 80);
        ctx.fillStyle = 'rgba(255,253,248,0.96)'; ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(bx - bw / 2, by, bw, bh, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e1b2e'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(this.hero.speech, bx, by + bh / 2 + 0.5);
        ctx.restore();
    }

    drawRoomBg(ctx) {
        const outline = '#334155';
        // 柔和直條紋壁紙
        const wg = ctx.createLinearGradient(0, 0, 0, 184);
        wg.addColorStop(0, '#7eaee6'); wg.addColorStop(1, '#cde4fe');
        ctx.fillStyle = wg; ctx.fillRect(0, 0, this.W, 184);
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        for (let sx = 0; sx < this.W; sx += 24) ctx.fillRect(sx, 0, 12, 184);
        // 腰線護牆板
        ctx.fillStyle = '#edf3fc'; ctx.fillRect(0, 146, this.W, 38);
        ctx.fillStyle = '#cbd8ec'; ctx.fillRect(0, 144, this.W, 4);
        ctx.fillStyle = '#dce6f5'; ctx.fillRect(0, 176, this.W, 8);

        // 溫潤木地板 + 質感木板縫
        const fg = ctx.createLinearGradient(0, 184, 0, this.H);
        fg.addColorStop(0, '#f0cda8'); fg.addColorStop(1, '#d6a476');
        ctx.fillStyle = fg; ctx.fillRect(0, 184, this.W, this.H - 184);
        ctx.fillStyle = 'rgba(138, 88, 46, 0.22)';
        for (let fy = 202; fy < this.H; fy += 20) ctx.fillRect(0, fy, this.W, 1.5);
        for (let fx = 30; fx < this.W; fx += 78) { ctx.fillRect(fx, 184, 1, 18); ctx.fillRect((fx + 38) % this.W, 202, 1, 20); ctx.fillRect((fx + 14) % this.W, 222, 1, 20); }
        ctx.fillStyle = outline; ctx.fillRect(0, 183, this.W, 2);

        // 層次地毯
        ctx.fillStyle = '#88b04b'; ctx.beginPath(); ctx.ellipse(185, 234, 142, 36, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#5c7c2c'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.strokeStyle = '#e5f0d5'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(185, 234, 126, 28, 0, 0, Math.PI * 2); ctx.stroke();

        // 可愛掛旗
        const flags = ['#f43f5e', '#facc15', '#38bdf8', '#a855f7', '#4ade80'];
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(40, 56); ctx.quadraticCurveTo(180, 72, 326, 52); ctx.stroke();
        flags.forEach((fc, i) => {
            const fx = 64 + i * 54, fy = 62 + Math.sin(i * 0.7) * 5;
            ctx.fillStyle = fc; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 18, fy); ctx.lineTo(fx + 9, fy + 16); ctx.closePath(); ctx.fill();
        });

        // 牆上畫框
        ctx.fillStyle = '#fff'; ctx.fillRect(54, 82, 54, 40); ctx.strokeStyle = '#7c4a2d'; ctx.lineWidth = 3; ctx.strokeRect(54, 82, 54, 40);
        ctx.fillStyle = '#e0f2fe'; ctx.fillRect(57, 85, 48, 34);
        ctx.fillStyle = '#52b788'; ctx.fillRect(68, 98, 24, 14);
        ctx.fillStyle = '#f77f00'; ctx.fillRect(74, 94, 6, 4); ctx.fillRect(84, 94, 6, 4);

        ctx.fillStyle = '#fff'; ctx.fillRect(126, 86, 42, 32); ctx.strokeStyle = '#7c4a2d'; ctx.strokeRect(126, 86, 42, 32);
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(129, 89, 36, 26);
        ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(147, 99, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e'; ctx.fillRect(146, 105, 2, 8);

        // 房門
        ctx.fillStyle = '#8b5e3c'; ctx.fillRect(212, 88, 52, 96);
        ctx.strokeStyle = '#4a2f1c'; ctx.lineWidth = 2.5; ctx.strokeRect(212, 88, 52, 96);
        ctx.fillStyle = '#734b2f'; ctx.fillRect(220, 98, 36, 34); ctx.fillRect(220, 140, 36, 34);
        ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(254, 136, 3.5, 0, Math.PI * 2); ctx.fill();

        // 窗戶（日夜雲朵與星空）
        ctx.fillStyle = this.isSleeping ? '#0f172a' : '#60a5fa';
        ctx.fillRect(352, 62, 92, 66);
        if (!this.isSleeping) {
            const wg2 = ctx.createLinearGradient(0, 62, 0, 128);
            wg2.addColorStop(0, '#38bdf8'); wg2.addColorStop(1, '#bae6fd');
            ctx.fillStyle = wg2; ctx.fillRect(352, 62, 92, 66);
            const cx = 360 + Math.sin(this.time * 0.4) * 14;
            ctx.fillStyle = 'rgba(255,255,255,0.9)';
            ctx.beginPath(); ctx.roundRect(cx, 74, 28, 8, 4); ctx.roundRect(cx + 38, 92, 24, 7, 4); ctx.fill();
            ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(420, 78, 9, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(418, 78, 8, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(422, 76, 7, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; [[366,74],[382,88],[370,104],[400,72],[432,102]].forEach(([sx,sy]) => ctx.fillRect(sx, sy, 2, 2));
        }
        ctx.strokeStyle = outline; ctx.lineWidth = 2.5; ctx.strokeRect(352, 62, 92, 66);
        ctx.fillStyle = outline; ctx.fillRect(397, 62, 2, 66); ctx.fillRect(352, 94, 92, 2);
        ctx.fillStyle = '#fb7185'; ctx.fillRect(352, 62, 16, 66); ctx.fillRect(428, 62, 16, 66);
        ctx.strokeRect(352, 62, 16, 66); ctx.strokeRect(428, 62, 16, 66);

        // 床與小床頭燈
        ctx.fillStyle = '#b08968'; ctx.fillRect(284, 140, 140, 56); ctx.strokeStyle = '#5c3d28'; ctx.strokeRect(284, 140, 140, 56);
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(292, 134, 46, 18); ctx.strokeStyle = '#94a3b8'; ctx.strokeRect(292, 134, 46, 18);
        ctx.fillStyle = '#57cc99'; ctx.fillRect(326, 148, 96, 46); ctx.strokeStyle = '#2d6a4f'; ctx.strokeRect(326, 148, 96, 46);
        ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(326, 152, 96, 6);
        // 小燈
        ctx.fillStyle = '#fde047'; ctx.fillRect(287, 128, 12, 10);

        // 左邊矮櫃書架與盆栽
        ctx.fillStyle = '#a47148'; ctx.fillRect(36, 150, 132, 36); ctx.strokeStyle = '#5c3d28'; ctx.strokeRect(36, 150, 132, 36);
        ['#ef4444','#3b82f6','#eab308','#22c55e','#a855f7'].forEach((bc, i) => { ctx.fillStyle = bc; ctx.fillRect(92 + i * 11, 157, 8, 22); });
        ctx.fillStyle = '#e07a5f'; ctx.fillRect(54, 136, 20, 15); ctx.strokeRect(54, 136, 20, 15);
        ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(64, 128, 11, 0, Math.PI * 2); ctx.arc(54, 132, 8, 0, Math.PI * 2); ctx.arc(74, 132, 8, 0, Math.PI * 2); ctx.fill();

        // 陽光與浮塵光粒
        if (!this.isSleeping) {
            ctx.fillStyle = 'rgba(255,255,255,0.14)';
            ctx.beginPath(); ctx.moveTo(352, 62); ctx.lineTo(444, 62); ctx.lineTo(340, 300); ctx.lineTo(190, 300); ctx.closePath(); ctx.fill();
            ctx.fillStyle = 'rgba(255, 250, 220, 0.55)';
            this.motes.slice(0, 12).forEach(m => { ctx.beginPath(); ctx.arc(m.x, m.y, m.s, 0, Math.PI * 2); ctx.fill(); });
        }
    }

    drawGymBg(ctx) {
        const wg = ctx.createLinearGradient(0, 0, 0, 186);
        wg.addColorStop(0, '#f5ebda'); wg.addColorStop(1, '#e0cfb5');
        ctx.fillStyle = wg; ctx.fillRect(0, 0, this.W, 186);
        // 木格柵道館牆
        ctx.fillStyle = 'rgba(130, 96, 62, 0.25)';
        for (let wx = 0; wx < this.W; wx += 48) ctx.fillRect(wx, 0, 3, 186);
        ctx.fillStyle = '#6f4e37'; ctx.fillRect(0, 0, this.W, 16);
        // 聚光燈
        ctx.fillStyle = 'rgba(255, 240, 190, 0.16)';
        ctx.beginPath(); ctx.moveTo(356, 16); ctx.lineTo(290, 280); ctx.lineTo(422, 280); ctx.closePath(); ctx.fill();
        // 地板與訓練墊
        const fg = ctx.createLinearGradient(0, 186, 0, this.H);
        fg.addColorStop(0, '#d6c1a3'); fg.addColorStop(1, '#b69c79');
        ctx.fillStyle = fg; ctx.fillRect(0, 186, this.W, this.H - 186);
        ctx.fillStyle = '#334155'; ctx.fillRect(0, 185, this.W, 2.5);
        ctx.fillStyle = 'rgba(74, 222, 128, 0.58)'; ctx.fillRect(54, 206, 372, 68);
        ctx.strokeStyle = '#14532d'; ctx.lineWidth = 3; ctx.strokeRect(54, 206, 372, 68);
        ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.5; ctx.strokeRect(62, 213, 356, 54);
        // 掛幅招牌
        ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.roundRect(56, 86, 148, 56, 10); ctx.fill();
        ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = '#ffd166'; ctx.font = '900 15px "Noto Sans TC", sans-serif'; ctx.fillText('DINO DOJO', 86, 110);
        ctx.fillStyle = '#86efac'; ctx.font = '700 11px "Noto Sans TC", sans-serif'; ctx.fillText(`戰力 ${this.getPowerScore()} · 打擊賺金幣`, 69, 130);
    }

    drawPunchingBag(ctx) {
        ctx.save(); ctx.translate(this.bag.x, 22); ctx.rotate(this.bag.angle);
        ctx.fillStyle = '#475569'; ctx.fillRect(-2.5, 0, 5, 86);
        ctx.fillStyle = this.bag.flash > 0.2 ? '#fde047' : '#e11d48';
        ctx.beginPath(); ctx.roundRect(-18, 86, 36, 70, 9); ctx.fill();
        ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(-13, 92, 6, 58);
        ctx.fillStyle = '#ffd166'; ctx.fillRect(-16, 112, 32, 16); ctx.strokeRect(-16, 112, 32, 16);
        ctx.restore();
    }

    drawArenaBg(ctx) {
        // 夕陽競技場天空
        const g = ctx.createLinearGradient(0, 0, 0, 178);
        g.addColorStop(0, '#312e81'); g.addColorStop(0.45, '#be185d'); g.addColorStop(0.78, '#f97316'); g.addColorStop(1, '#fde047');
        ctx.fillStyle = g; ctx.fillRect(0, 0, this.W, 178);
        // 巨型落日
        ctx.fillStyle = 'rgba(254, 249, 195, 0.85)'; ctx.beginPath(); ctx.arc(this.W / 2, 146, 46, 0, Math.PI * 2); ctx.fill();
        // 觀眾席剪影與應援跳動
        ctx.fillStyle = '#1e1b4b'; ctx.fillRect(0, 142, this.W, 38);
        for (let i = 0; i < 36; i++) {
            const px = 8 + i * 13.5;
            const jump = Math.abs(Math.sin(this.time * 6 + i * 0.9)) * 4;
            ctx.beginPath(); ctx.arc(px, 146 - jump, 4, 0, Math.PI * 2); ctx.fill();
            ctx.fillRect(px - 4, 150 - jump, 8, 14);
        }
        // 地板石磚擂台
        ctx.fillStyle = '#334155'; ctx.fillRect(0, 178, this.W, 122);
        const ag = ctx.createLinearGradient(0, 188, 0, 278);
        ag.addColorStop(0, '#f1d9c6'); ag.addColorStop(1, '#cfa68a');
        ctx.fillStyle = ag; ctx.beginPath(); ctx.roundRect(24, 188, 432, 88, 14); ctx.fill();
        ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 3; ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(this.W / 2, 188); ctx.lineTo(this.W / 2, 276); ctx.stroke();
        ctx.beginPath(); ctx.arc(this.W / 2, 232, 24, 0, Math.PI * 2); ctx.stroke();
    }

    drawPvpBarsAndEnemy(ctx) {
        PixelSprites.drawCharacter(ctx, this.pvp.opponentId, {
            x: this.pvp.enX, y: this.pvp.enY, dir: this.pvp.enDir, scale: 1.1,
            time: this.time, state: this.pvp.enState, hitFlash: this.pvp.enHitFlash,
            isTransformed: this.pvp.enTransformed, actionProg: 1 - this.pvp.enStateTimer / this.pvp.enActionDur
        });
        const drawBar = (x, y, w, hp, maxHp, name, color, rightAlign) => {
            const pct = clamp(hp / maxHp, 0, 1);
            ctx.fillStyle = 'rgba(12,18,34,0.9)'; ctx.beginPath(); ctx.roundRect(x, y, w, 28, 7); ctx.fill();
            ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.roundRect(x + 5, y + 15, w - 10, 8, 4); ctx.fill();
            const fw = Math.round((w - 10) * pct);
            if (fw > 0) { ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(rightAlign ? x + w - 5 - fw : x + 5, y + 15, fw, 8, 4); ctx.fill(); }
            ctx.fillStyle = '#fff'; ctx.font = '700 10px "Noto Sans TC", sans-serif';
            ctx.textAlign = rightAlign ? 'right' : 'left';
            ctx.fillText(`${name}  ${hp}/${maxHp}`, rightAlign ? x + w - 6 : x + 6, y + 11);
        };
        drawBar(14, 92, 194, this.pvp.myHp, this.pvp.myMaxHp, `${this.playerName}·${this.getChar().name}`, '#4ade80', false);
        drawBar(this.W - 208, 92, 194, this.pvp.enHp, this.pvp.enMaxHp, this.pvp.opponentName, '#fb7185', true);

        const ePct = this.pvp.enTransformed ? clamp(this.pvp.enTransformTimer / 6.5, 0, 1) : clamp(this.pvp.enCharge / 100, 0, 1);
        ctx.fillStyle = 'rgba(12,18,34,0.85)'; ctx.fillRect(this.W - 208, 123, 194, 5);
        ctx.fillStyle = this.pvp.enTransformed ? '#f43f5e' : '#facc15';
        ctx.fillRect(this.W - 208 + 194 * (1 - ePct), 123, 194 * ePct, 5);

        ctx.fillStyle = '#fde047'; ctx.font = '900 18px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.lineWidth = 3; ctx.strokeStyle = '#141122'; ctx.strokeText('VS', this.W / 2, 112); ctx.fillText('VS', this.W / 2, 112);
        ctx.textAlign = 'left';
    }

    /* ==================== 高清動態標題背景 + 角色展示 ==================== */
    renderTitleAndPreviews() {
        const bg = document.getElementById('title-bg-canvas');
        if (bg && this.appState === 'title') {
            const c = bg.getContext('2d');
            c.clearRect(0, 0, 960, 600);
            // 豐富晨曦天空漸層
            const sky = c.createLinearGradient(0, 0, 0, 470);
            sky.addColorStop(0, '#172554'); sky.addColorStop(0.38, '#2563eb'); sky.addColorStop(0.75, '#7dd3fc'); sky.addColorStop(1, '#fef08a');
            c.fillStyle = sky; c.fillRect(0, 0, 960, 470);

            // 太陽與緩慢旋轉光芒
            c.save(); c.translate(480, 390); c.rotate(this.time * 0.08);
            c.fillStyle = 'rgba(255, 245, 190, 0.14)';
            for (let i = 0; i < 12; i++) {
                c.rotate(Math.PI / 6);
                c.beginPath(); c.moveTo(0, 0); c.lineTo(-32, -460); c.lineTo(32, -460); c.closePath(); c.fill();
            }
            c.restore();
            c.fillStyle = 'rgba(254, 249, 195, 0.9)'; c.beginPath(); c.arc(480, 390, 74, 0, Math.PI * 2); c.fill();

            // 立體柔和雲層（非扁平橢圓！）
            const drawCloud = (cx, cy, s) => {
                c.fillStyle = 'rgba(255,255,255,0.88)';
                c.beginPath();
                c.arc(cx, cy, 24 * s, 0, Math.PI * 2);
                c.arc(cx + 26 * s, cy - 10 * s, 28 * s, 0, Math.PI * 2);
                c.arc(cx + 56 * s, cy, 22 * s, 0, Math.PI * 2);
                c.arc(cx - 22 * s, cy + 4 * s, 18 * s, 0, Math.PI * 2);
                c.fill();
            };
            drawCloud(((this.time * 16) % 1160) - 100, 120, 1.05);
            drawCloud(((this.time * 11 + 520) % 1160) - 100, 190, 0.85);
            drawCloud(((this.time * 14 + 840) % 1160) - 100, 92, 0.72);

            // 遠山與中景山丘
            c.fillStyle = '#3b82a6';
            c.beginPath(); c.moveTo(0, 470); c.lineTo(180, 290); c.lineTo(360, 430); c.lineTo(540, 260); c.lineTo(740, 410); c.lineTo(960, 280); c.lineTo(960, 470); c.closePath(); c.fill();
            c.fillStyle = '#2d8a68';
            c.beginPath(); c.moveTo(0, 490); c.quadraticCurveTo(220, 385, 480, 445); c.quadraticCurveTo(750, 375, 960, 460); c.lineTo(960, 600); c.lineTo(0, 600); c.closePath(); c.fill();

            // 前景草地與野花
            const grass = c.createLinearGradient(0, 455, 0, 600);
            grass.addColorStop(0, '#4ade80'); grass.addColorStop(0.55, '#16a34a'); grass.addColorStop(1, '#14532d');
            c.fillStyle = grass; c.fillRect(0, 468, 960, 132);
            c.fillStyle = '#86efac'; c.fillRect(0, 468, 960, 6);
            [[80,500,'#fef08a'],[160,540,'#fda4af'],[310,515,'#fff'],[670,520,'#fef08a'],[810,505,'#fda4af'],[890,548,'#fff']].forEach(([fx,fy,fc]) => {
                c.fillStyle = fc; c.beginPath(); c.arc(fx, fy, 5, 0, Math.PI * 2); c.fill();
            });

            // 飄浮金光粒子
            this.motes.forEach(m => {
                c.fillStyle = 'rgba(255, 245, 180, 0.72)';
                c.beginPath(); c.arc(m.x * 2, m.y * 2, m.s * 1.4, 0, Math.PI * 2); c.fill();
            });
        }

        // 標題畫面 3 角色高清展示舞台（留足長槍頭部空間！）
        const tc = document.getElementById('title-preview-canvas');
        if (tc && this.appState === 'title') {
            const c = tc.getContext('2d');
            c.clearRect(0, 0, 840, 240);
            const items = [
                { id: 'dino', x: 170, label: '暴龍男孩', dir: 1 },
                { id: 'teacher', x: 420, label: '表意老師', dir: 1 },
                { id: 'chuuni', x: 670, label: '中二男孩', dir: -1 }
            ];
            items.forEach((it, idx) => {
                c.fillStyle = 'rgba(255, 255, 255, 0.14)';
                c.beginPath(); c.ellipse(it.x, 198, 72, 16, 0, 0, Math.PI * 2); c.fill();
                PixelSprites.drawCharacter(c, it.id, { x: it.x, y: 192, dir: it.dir, scale: 2.35, time: this.time + idx * 0.7, state: 'idle' });
                c.fillStyle = 'rgba(12, 18, 36, 0.82)'; c.beginPath(); c.roundRect(it.x - 54, 204, 108, 28, 12); c.fill();
                c.strokeStyle = 'rgba(255, 209, 102, 0.7)'; c.lineWidth = 2; c.stroke();
                c.fillStyle = '#fef3c7'; c.font = '800 15px "Noto Sans TC", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
                c.fillText(it.label, it.x, 219);
            });
        }

        if (this.appState === 'gacha') {
            ['dino', 'teacher', 'chuuni'].forEach(id => this.renderPortrait(`gslot-${id}`, id, 1.55));
            if (this.drawnCharId) this.renderPortrait('gacha-hero-canvas', this.drawnCharId, 2.35);
        }
    }

    renderPortrait(canvasId, charId, scale = 1.5) {
        const cv = document.getElementById(canvasId);
        if (!cv) return;
        const c = cv.getContext('2d');
        c.clearRect(0, 0, cv.width, cv.height);
        PixelSprites.drawCharacter(c, charId, {
            x: cv.width / 2, y: cv.height - Math.round(cv.height * 0.12), dir: 1, scale,
            time: this.time, suitVariant: charId === this.charId ? this.suitVariant : 0
        });
    }

    updateHUD() {
        const c = this.getChar();
        document.getElementById('hud-player-name').textContent = this.playerName;
        document.getElementById('hud-day-badge').textContent = `${this.isSleeping ? '🌙' : '☀'} D${this.day}`;
        document.getElementById('hud-char-line').textContent = `${c.name} Lv.${this.stats.level}`;
        document.getElementById('hud-coins').textContent = this.coins;
        document.getElementById('hud-upg-dot').classList.toggle('hidden', (this.stats.upgradePoints || 0) <= 0);
        document.getElementById('bar-hunger').style.width = `${this.stats.hunger}%`;
        document.getElementById('num-hunger').textContent = this.stats.hunger;
        document.getElementById('bar-happy').style.width = `${this.stats.happy}%`;
        document.getElementById('num-happy').textContent = this.stats.happy;
        document.getElementById('bar-energy').style.width = `${this.stats.energy}%`;
        document.getElementById('num-energy').textContent = this.stats.energy;
        const need = this.stats.level * 100;
        const pct = Math.min(100, Math.round(this.stats.exp / need * 100));
        document.getElementById('bar-exp').style.width = `${pct}%`;
        document.getElementById('lbl-exp').textContent = `EXP Lv.${this.stats.level}`;
        document.getElementById('num-exp').textContent = `${pct}%`;

        const av = document.getElementById('hud-avatar');
        if (av) {
            const ac = av.getContext('2d');
            ac.clearRect(0, 0, av.width, av.height);
            PixelSprites.drawCharacter(ac, this.charId, { x: 38, y: 80, dir: 1, scale: 1.4, time: 0, suitVariant: this.suitVariant });
        }
    }

    loop(ts) {
        if (!this.lastFrame) this.lastFrame = ts;
        const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastFrame) / 1000));
        this.lastFrame = ts;
        this.update(dt);
        if (this.appState === 'playing') this.draw();
        requestAnimationFrame(t => this.loop(t));
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.game = new DinoAcademyGame();
});
