// ═══════════════════════════════════════════════════════════════════════════
//                    BH-HASAN X-MD - BOT CONFIGURATION
// ═══════════════════════════════════════════════════════════════════════════

const fs = require('fs');
const dotenv = require('dotenv');

if (fs.existsSync('.env')) {
    dotenv.config({ path: '.env' });
}

module.exports = {

    // SESSION & DATABASE
    SESSION_ID: process.env.SESSION_ID || "MINI BOT",
    MONGODB_URI: process.env.MONGODB_URI || '',

    // BOT IDENTITY
    PREFIX: process.env.PREFIX || '.',
    MODE: process.env.MODE || process.env.WORK_TYPE || 'public',

    BOT_NAME: process.env.BOT_NAME || '𝗕𝗛- 𝗛𝗔𝗦𝗔𝗡 𝗫 -𝗠𝗗',
    OWNER_NAME: process.env.OWNER_NAME || '𝗕𝗛- 𝗛𝗔𝗦𝗔𝗡 𝗫 -𝗠𝗗',

    OWNER_NUMBER: process.env.OWNER_NUMBER
        ? process.env.OWNER_NUMBER.split(',')
        : ['8801310471603'],

    BOT_FOOTER: process.env.BOT_FOOTER || '© POWERED BY BH-HASAN X-MD',

    // STATUS AUTOMATION
    AUTO_STATUS_SEEN: process.env.AUTO_STATUS_SEEN || 'true',
    AUTO_STATUS_REACT: process.env.AUTO_STATUS_REACT || 'true',
    AUTO_STATUS_EMOJIS: ['❤️', '🔥', '👑', '💯', '😍', '💖', '✨'],
    AUTO_STATUS_REPLY: process.env.AUTO_STATUS_REPLY || 'false',
    AUTO_STATUS_MSG: process.env.AUTO_STATUS_MSG || '❤️ Nice status!',

    // PRESENCE & CHAT
    READ_MESSAGE: process.env.READ_MESSAGE || 'false',
    AUTO_TYPING: process.env.AUTO_TYPING || 'false',
    AUTO_RECORDING: process.env.AUTO_RECORDING || 'false',
    BOT_ONLINE: process.env.BOT_ONLINE || 'true',
    KEEP_ONLINE: process.env.KEEP_ONLINE || 'true',

    // ANTI-DELETE
    ANTIDELETE: process.env.ANTIDELETE || 'false',
    ANTIDELETE_NOTIFY: process.env.ANTIDELETE_NOTIFY || 'false',

    // ANTI-CALL
    ANTI_CALL: process.env.ANTI_CALL || 'false',
    REJECT_MSG: process.env.REJECT_MSG || '📵 Call rejected by bot',

    // GROUP MANAGEMENT
    GROUP_WELCOME: process.env.GROUP_WELCOME || 'false',
    GROUP_GOODBYE: process.env.GROUP_GOODBYE || 'false',
    GROUP_PROMOTE: process.env.GROUP_PROMOTE || 'false',
    GROUP_DEMOTE: process.env.GROUP_DEMOTE || 'false',

    WELCOME_MESSAGE: process.env.WELCOME_MESSAGE || '👋 Welcome to the group!',
    GOODBYE_MESSAGE: process.env.GOODBYE_MESSAGE || '👋 Goodbye!',

    // REACTION SETTINGS
    CUSTOM_REACT: process.env.CUSTOM_REACT || 'false',

    CUSTOM_REACT_EMOJIS: process.env.CUSTOM_REACT_EMOJIS ||
        '💕,👑,♥️,😘,❤️,🦁,☺️,💫,👍🏻,🙂',

    SEND_UNKNOWN_COMMAND: process.env.SEND_UNKNOWN_COMMAND || 'true',

    // MEDIA
    IMAGE_PATH: process.env.IMAGE_PATH || '',

    // OWNER & GITHUB LINKS
    OWNER_LINK: process.env.OWNER_LINK || 'https://wa.me/8801310471603',

    REPO: process.env.REPO ||
        'https://github.com/blackhathasan/BH--HASAN-X-MD2.0',

    // DEBUG & LOGGING
    DEBUG: process.env.DEBUG || 'false',
    LOGGING_ENABLED: process.env.LOGGING_ENABLED || 'true',

    // BAILEYS
    BAILEYS: '@whiskeysockets/baileys',

    // TELEGRAM (OPTIONAL)
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || 'AAHekLh8pDh5yPOa6Bjsf-rR9zATiMKef7E',
    TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || '@hasan_bct'

};

// © BH-HASAN X-MD
// Developer: BH-HASAN
// Version: 2.0.0