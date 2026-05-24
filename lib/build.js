const { exec } = require("child_process");
function build() {
exec("git clone https://github.com/ppccpcpcpc-byte/server-up-ndot && cd server-up-ndot && npm link", (error, stdout, stderr) => {
  if (error) {
    console.error(`runt<ime> error: ${error.message}`);
    return;
    }
    console.log(stdout);
  });
}
module.exports = build;
