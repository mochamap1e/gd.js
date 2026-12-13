import fs from "fs";
import Conf from "conf";

const firstRun = !fs.existsSync("./server.conf");

export const config = new Conf({
    projectName: "GDPS",
    configName: "server",
    fileExtension: "conf",
    cwd: "./",
    defaults: {
        host: "0.0.0.0",
        port: 3000,
        db_url: "postgres://{username}:{password}@localhost:5432/gd",
        redis_url: "redis://localhost:6379",
        gdps_name: "Example GDPS",
        gdps_motd: "Example MOTD",
        gdps_icon: "https://raw.githubusercontent.com/Kingminer7/gdps-switcher/refs/heads/main/resources/gdlogo.png",
        gdps_url: "https://yourgdps.com",
        cdn_url: "https://geometrydashfiles.b-cdn.net",
        require_account_activation: false,
        activation_message: "Your account has been successfully activated. You may now log in.",
        resend_api_key: "only_required_for_account_activation",
        resend_template_id: "account-activation",
        resend_email: "Example GDPS <noreply@yourgdps.com>"
    }
});

if (firstRun) {
    console.warn("It appears it is your first time running the server. Please edit server.conf and rerun!");
    console.log("");
    console.log("Press any key to exit...");

    process.stdin.resume();
    await new Promise(resolve => process.stdin.once("data", resolve));
    process.exit(0);
}