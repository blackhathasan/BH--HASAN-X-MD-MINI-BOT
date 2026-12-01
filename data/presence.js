
// ============================================
// 📁 data/presence.js - PRESENCE CONTROL
// 👑 Brand: BH- HASAN X -MD
// 🔥 Developer: EW,R HASAN
// ⚡ Auto Typing, Recording & Online Status
// ============================================

const config = require('../config');

/**
 * ⚡ BH- HASAN X -MD
 * 🟢 Presence Control - Auto Typing/Recording
 * @param {Object} conn - WhatsApp socket
 * @param {Object} update - Presence update data
 */
async function PresenceControl(conn, update) {
    try {
        if (!update || !update.id) return;

        const { id, presences } = update;

        if (config.PRESENCE_CONTROL !== 'true') return;

        let userConfig = {};

        try {
            const { getUserConfigFromMongoDB } = require('../lib/database');

            userConfig =
                await getUserConfigFromMongoDB(id.split('@')[0]) || {};

        } catch (e) {
            userConfig = {
                AUTO_TYPING: config.AUTO_TYPING || 'false',
                AUTO_RECORDING: config.AUTO_RECORDING || 'false',
                AUTO_ONLINE: config.AUTO_ONLINE || 'false'
            };
        }

        // ⚡ AUTO TYPING
        if (
            userConfig.AUTO_TYPING === 'true' ||
            config.AUTO_TYPING === 'true'
        ) {
            try {
                await conn.sendPresenceUpdate('composing', id);
            } catch (e) {}
        }

        // 🎙️ AUTO RECORDING
        if (
            userConfig.AUTO_RECORDING === 'true' ||
            config.AUTO_RECORDING === 'true'
        ) {
            try {
                await conn.sendPresenceUpdate('recording', id);
            } catch (e) {}
        }

        // 🟢 AUTO ONLINE
        if (
            userConfig.AUTO_ONLINE === 'true' ||
            config.AUTO_ONLINE === 'true'
        ) {
            try {
                await conn.sendPresenceUpdate('available', id);
            } catch (e) {}
        }

    } catch (error) {
        console.error(
            '[BH- HASAN X -MD] PresenceControl Error:',
            error.message
        );
    }
}

/**
 * ⚡ BH- HASAN X -MD
 * 🟢 Bot Activity Filter
 * @param {Object} conn - WhatsApp socket
 */
async function BotActivityFilter(conn) {
    try {
        if (!conn) return;

        // 🟢 SET BOT ONLINE
        if (config.BOT_ONLINE === 'true') {
            try {
                await conn.sendPresenceUpdate('available');
            } catch (e) {}
        }

        // ⚡ KEEP BOT ONLINE
        if (config.KEEP_ONLINE === 'true') {
            const interval = setInterval(async () => {
                try {
                    await conn.sendPresenceUpdate('available');
                } catch (e) {
                    clearInterval(interval);
                }
            }, 30000);

            if (!global._presenceIntervals) {
                global._presenceIntervals = [];
            }

            global._presenceIntervals.push(interval);
        }

    } catch (error) {
        console.error(
            '[BH- HASAN X -MD] BotActivityFilter Error:',
            error.message
        );
    }
}

/**
 * 🧹 BH- HASAN X -MD
 * Cleanup Presence Intervals
 */
function cleanupPresence() {
    if (global._presenceIntervals) {
        for (const interval of global._presenceIntervals) {
            clearInterval(interval);
        }

        global._presenceIntervals = [];
    }

    console.log('[BH- HASAN X -MD] Presence Cleanup Complete');
}

// ============================================
// ⚡ BH- HASAN X -MD
// 👑 DEVELOPED BY EW,R HASAN
// ============================================

module.exports = {
    PresenceControl,
    BotActivityFilter,
    cleanupPresence
};
