const HourLog = (text) => {
    const date = new Date();
    const nowHour = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()} |`;

    console.log(`${nowHour} ${text}`);
};

module.exports = HourLog;
