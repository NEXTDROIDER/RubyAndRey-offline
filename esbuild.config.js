const path = require('path');
const esbuild = require('esbuild');

const args = process.argv.slice(2);
const argMap = {};
args.forEach(arg => {
  const [key, value] = arg.split('=');
  argMap[key.replace(/^--/, '')] = value;
})

const gmv = argMap.gmv
 
// v70 is blocked until its Android arm64 metadata is independently verified.
// This prevents accidental reuse of offsets from another game version.
if (gmv === "70") {
  console.error("[Ruby & Rey] v70 Android arm64 is a porting scaffold, not a runnable target yet.");
  console.error("[Ruby & Rey] Run npm run check:v70; do not substitute v64 offsets.");
  process.exit(2);
}

let devicePath = argMap.device === "android" ? "android/arm64" : "ios"

esbuild.build({
  entryPoints: ['src/init.ts'],
  bundle: true,
  outfile: 'script.js',
  plugins: [
    {
      name: 'get-correct-ver',
      setup(build) {
        build.onResolve({ filter: /^version$/ }, args => {
          return {
            path: path.resolve(__dirname, `src/version/v${gmv}/${devicePath}/version.ts`),
            namespace: 'file'
          }
        })

        build.onResolve({ filter: /^OwnHomeDataMessage$/ }, args => {
          return {
            path: path.resolve(__dirname, `src/packets/server/ownhomedatamessage/v${gmv}/ownhomedatamessage.ts`),
            namespace: 'file'
          }
        })
      }
    }
  ]
}).catch(() => process.exit(1))