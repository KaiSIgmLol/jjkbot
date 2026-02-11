const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const balances = {};
const inventory = {};

const traits = ["Heavenly Restriction", "Six Eyes", "Cursed Energy Boost", "Black Flash Mastery"];
const clans = ["Gojo Clan", "Zenin Clan", "Kamo Clan", "Itadori Clan"];

const shop = {
    traitspin: 1,
    clanspin: 1,
    customcursetool: 20,
    customct: 100
};

client.on("ready", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async message => {
    if (message.author.bot) return;

    const userId = message.author.id;
    balances[userId] = (balances[userId] || 0) + 0.005;

    if (!message.content.startsWith("!")) return;

    const args = message.content.slice(1).split(" ");
    const command = args[0].toLowerCase();

    if (command === "balance") {
        message.reply(`Balance: $${balances[userId].toFixed(3)}`);
    }

    if (command === "shop") {
        let msg = "Shop:\n";
        for (let item in shop) msg += `${item} - $${shop[item]}\n`;
        message.reply(msg);
    }

    if (command === "buy") {
        const item = args[1];
        if (!shop[item]) return message.reply("Item not found.");
        if ((balances[userId] || 0) < shop[item])
            return message.reply("Not enough money.");

        balances[userId] -= shop[item];
        inventory[userId] = inventory[userId] || [];

        if (item === "traitspin") {
            const trait = traits[Math.floor(Math.random() * traits.length)];
            inventory[userId].push(trait);
            return message.reply(`You got: ${trait}`);
        }

        if (item === "clanspin") {
            const clan = clans[Math.floor(Math.random() * clans.length)];
            inventory[userId].push(clan);
            return message.reply(`You joined: ${clan}`);
        }

        if (item === "customcursetool") {
            inventory[userId].push("Custom Curse Tool");
            return message.reply("You got a Custom Curse Tool");
        }

        if (item === "customct") {
            const role = await message.guild.roles.create({ name: `${message.author.username} CT` });
            await message.member.roles.add(role);
            return message.reply("Custom CT role created");
        }
    }

    if (command === "inventory") {
        if (!inventory[userId] || inventory[userId].length === 0)
            return message.reply("Inventory empty.");
        message.reply(inventory[userId].join("\n"));
    }
});

client.login(process.env.TOKEN);
