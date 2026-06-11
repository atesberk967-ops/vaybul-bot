const { Telegraf } = require('telegraf');

const bot = new Telegraf('8901326644:AAF21ffMhzqMFwFnTsQdy_079_BO8WEn6bk');

bot.hears('!site', async (ctx) => {
    await ctx.replyWithPhoto(
        { source: './vaybul.png' },
        {
           caption: `🔥━━━━━━━━━━━━━━━━🔥

🐂 VAYBUL GÜVENİLİR SİTELER

✅ %100 Güvenilir Siteler
⚡ Hızlı Erişim
🎁 Özel Kampanyalar
🛡️ Doğrulanmış Platformlar
🎧 7/24 Canlı Destek

🔥━━━━━━━━━━━━━━━━🔥`,
            reply_markup: {
                inline_keyboard: [
                    [
                        {
                            text: '🌐 VAYBUL.COM',
                            url: 'https://vaybul.com/'
                        }
                    ],
                    [
                        {
                            text: '📺 YouTube',
                            url: 'https://www.youtube.com/@BerkCeo'
                        },
                        {
                            text: '📸 Instagram',
                            url: 'https://www.instagram.com/berkk.ceo/'
                        }
                    ],
                    [
                        {
                            text: '💼 Sponsorluk',
                            url: 'https://t.me/vaybulmarketing'
                        }
                    ]
                ]
            }
        }
    );
});

bot.hears('!youtube', async (ctx) => {
    await ctx.reply(
        '📺 Berk Ceo YouTube Kanalı',
        {
            reply_markup: {
                inline_keyboard: [
                    [
                        {
                            text: '▶️ YouTube Kanalına Git',
                            url: 'https://www.youtube.com/@BerkCeo'
                        }
                    ]
                ]
            }
        }
    );
});

bot.hears('!instagram', async (ctx) => {
    await ctx.reply(
        '📸 Resmi Instagram Hesabı',
        {
            reply_markup: {
                inline_keyboard: [
                    [
                        {
                            text: '📸 Instagram',
                            url: 'https://www.instagram.com/berkk.ceo/'
                        }
                    ]
                ]
            }
        }
    );
});

bot.hears('!reklam', async (ctx) => {
    await ctx.reply(
        '💼 Reklam ve Sponsorluk',
        {
            reply_markup: {
                inline_keyboard: [
                    [
                        {
                            text: '💼 @vaybulmarketing',
                            url: 'https://t.me/vaybulmarketing'
                        }
                    ]
                ]
            }
        }
    );
});

bot.launch();

console.log('🚀 VAYBUL BOT AKTİF!');